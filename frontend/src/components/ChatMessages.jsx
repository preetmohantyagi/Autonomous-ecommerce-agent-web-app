function ChatMessages({ messages, isLoading }) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div className="max-w-xl rounded-xl bg-gray-100 p-4">
              <p className="mb-2 text-sm font-semibold">
                {message.role === "user" ? "You" : "ShopPilot AI"}
              </p>

              <p className="text-gray-700">{message.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-xl bg-gray-100 p-4 text-sm text-gray-500">
              ShopPilot is Thinking...
            </div>
          </div>
        )
        }
      </div>
    </div>
  );
}

export default ChatMessages;
