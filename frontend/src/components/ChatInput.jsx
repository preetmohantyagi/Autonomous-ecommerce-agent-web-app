import {useState} from 'react'
import { Send } from 'lucide-react'

function ChatInput({onSendMessage}) {

    const [message,setMessage]= useState("")
     return (
        <div className="border-t bg-white p-4">
        <div className="flex items-end gap-3 w-full">
            <textarea 
        value={message}
        onChange={(e)=>{setMessage(e.target.value)}}
        placeholder="Tell me what you're looking for..."
        rows={2}
        className="flex-1 min-w-0 resize-none rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
        onClick={()=>{
            onSendMessage(message)
            setMessage("")
        }}
        type='button'
        disabled={!message.trim()}
        className="rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700 disabled:opacity-50">
            <Send size={20}/>

        </button>

        </div>
        
        </div>
  )
}

export default ChatInput
