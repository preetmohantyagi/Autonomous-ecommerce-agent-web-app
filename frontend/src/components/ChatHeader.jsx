
function ChatHeader() {
  return (
    <header className="border-b px-6 py-4">
        <div className='flex items-center justify-between'>
            <div>
                <h1 className='text-xl font-bold'>
                    ShopPilot AI Assistant
                </h1>
                <p className='text-sm text-gray-500 '>
                    Your personal AI-powered Shopping Companion
                </p>
            </div>
            <span className='text-sm text-green-600'>
                 ● Online
            </span>
        </div>
    </header>
  )
}

export default ChatHeader
