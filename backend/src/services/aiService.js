const createError = require("../utils/createError");

const AI_SERVICE_URL = process.env.AI_SERVICE_URL;
const INTERNAL_API_KEY = process.env.INTERNAL_API_KEY;

async function sendMessageToAI(
  message,
  conversationHistory = [],
  requirements = {},
  products = [],
) {
  try {
    const response = await fetch(`${AI_SERVICE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Internal-Key": INTERNAL_API_KEY,
      },
      body: JSON.stringify({
        message,
        conversation_history: conversationHistory,
        requirements,
        products,
      }),
      signal: AbortSignal.timeout(30000),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw createError(502, "AI service request failed", "AI_SERVICE_ERROR");
    }
    if (
      !data ||
      typeof data.reply !== "string" ||
      !data.reply.trim() ||
      typeof data.intent !== "string"
    ) {
      throw createError(
        502,
        "AI service returned an invalid response",
        "AI_INVALID_RESPONSE",
      );
    }
c
    return data;
  } catch (error) {
    if (error.name === "TimeoutError") {
      throw createError(
        504,
        "AI service request timed out",
        "AI_SERVICE_TIMEOUT",
      );
    }
    if (error.statusCode) {
      throw error;
    }

    throw createError(
      502,
      "Unable to connect to AI service",
      "AI_SERVICE_UNAVAILABLE",
    );
  }
}

module.exports = { sendMessageToAI };
;
