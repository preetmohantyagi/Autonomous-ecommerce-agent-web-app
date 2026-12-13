const Conversation = require("../models/Conversation");
const createError = require("../utils/createError");
const aiService = require("./aiService");
const productService = require("./productService");
const { rankProducts, compareProducts } = require("./productRankingService");

const getUserConversations = async (userId) => {
  return Conversation.find({ user: userId })
    .select("title updatedAt createdAt")
    .sort({ updatedAt: -1 });
};

const getConversationById = async (conversationId, userId) => {
  const conversation = await Conversation.findOne({
    _id: conversationId,
    user: userId,
  });

  if (!conversation) {
    throw createError(404, "Conversation not found", "CONVERSATION_NOT_FOUND");
  }

  return conversation;
};

const createConversation = async (userId, title) => {
  return Conversation.create({
    user: userId,
    title: title || "New Conversation",
    messages: [],
    agentState: {},
  });
};

const sendMessage = async (conversationId, userId, message) => {
  const conversation = await getConversationById(conversationId, userId);

  const conversationHistory = conversation.messages.slice(-20).map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const requirements = conversation.agentState || {};
  const aiResponse = await aiService.sendMessageToAI(
    message,
    conversationHistory,
    requirements,
  );
  let finalResponse = aiResponse;
  let products = [];
  let visualPrompt = "";
  if (aiResponse.intent === "room_visualization") {
    visualPrompt = aiResponse.visual_prompt || "";
  }

if (
  ["shopping", "product_comparison"].includes(aiResponse.intent) &&
  !aiResponse.requires_clarification
) {
  const category = aiResponse.category || requirements.category || "";
  const brand = aiResponse.brand || requirements.brand || "";
  const budget =
    aiResponse.budget > 0
      ? aiResponse.budget
      : requirements.budget || 0;

  // Fetch products from MockProvider through productService
  products = await productService.searchProducts({
    query: message,
    category,
  });

  // Filter by brand and budget
  products = products.filter((product) => {
    const matchesBrand =
      !brand ||
      (product.brand || "")
        .toLowerCase()
        .includes(brand.toLowerCase());

    const matchesBudget =
      budget <= 0 || product.priceMinor <= budget * 100;

    return matchesBrand && matchesBudget;
  });

  // Rank matching products
  products = rankProducts(
    products,
    aiResponse.preferences || requirements.preferences || [],
    budget * 100,
  );

  if (aiResponse.intent === "product_comparison") {
    products = compareProducts(products);
  }

  // Generate final response using matching products
  finalResponse = await aiService.sendMessageToAI(
    message,
    conversationHistory,
    {
      ...requirements,
      category,
      budget,
      brand,
      use_case: aiResponse.use_case || requirements.use_case || "",
      preferences:
        aiResponse.preferences || requirements.preferences || [],
    },
    products,
  );
}




const nextAgentState = {
  ...requirements,
  category: aiResponse.category || requirements.category || "",
  budget:
    aiResponse.budget > 0
      ? aiResponse.budget
      : requirements.budget || 0,
  brand: aiResponse.brand || requirements.brand || "",
  use_case: aiResponse.use_case || requirements.use_case || "",
  preferences:
    Array.isArray(aiResponse.preferences) &&
    aiResponse.preferences.length > 0
      ? aiResponse.preferences
      : requirements.preferences || [],
};

  const title =
    conversation.messages.length === 0 &&
    conversation.title === "New Conversation"
      ? message.trim().slice(0, 50)
      : conversation.title;

  const updatedConversation = await Conversation.findOneAndUpdate(
    {
      _id: conversationId,
      user: userId,
      __v: conversation.__v,
    },
    {
      $push: {
        messages: {
          $each: [
            { role: "user", content: message },
            {
              role: "assistant",
              content: finalResponse.reply,
              trace: finalResponse.trace,
            },
          ],
        },
      },
      $set: {
        title,
        agentState: nextAgentState,
      },
      $inc: { __v: 1 },
    },
    { new: true },
  );

  if (!updatedConversation) {
    throw createError(
      409,
      "Conversation was updated by another request. Please retry.",
      "CONVERSATION_CONFLICT",
    );
  }

  return {
    conversation: updatedConversation,
    reply: finalResponse.reply,
    intent: finalResponse.intent,
    requiresClarification: finalResponse.requires_clarification,
    trace: finalResponse.trace,
    products,
    visualPrompt,
  };
};

module.exports = {
  getUserConversations,
  getConversationById,
  createConversation,
  sendMessage,
};
