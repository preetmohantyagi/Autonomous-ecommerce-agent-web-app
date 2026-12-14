
function ChatMessages() {
  return (
    <div  className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        <div  className="flex justify-start">
            <div className="max-w-xl rounded-xl bg-gray-100 p-4">
                <p  className="text-sm font-semibold mb-2">
                    ShopPilot AI
                </p>
                <p className="text-gray-700">
                    Hi! I'm your ShopPilot shopping assistant.
                    Tell me what you're looking for, and I'll help
                    you find products that match your needs and budget.
                </p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default ChatMessages
