import ChatHeader from "../components/ChatHeader";
import ChatMessages from "../components/ChatMessages";
import ChatInput from "../components/ChatInput";
import { useState } from "react";


function Chat() {
    const [messages, setMessages] = useState([]);
    const [isLoading,setIsLoading] = useState(false)

    const handleSendMesssage = (message) =>{
        if(!message.trim()) return;

        const newMessage = {
            role:"user",
            content:message
        }
        
        setIsLoading(true)
        setTimeout(()=>{
            const aiMessage = {
                role:"asistant",
                content:"Thanks for sharing, I am understanding your Shopping Requirements",
            }

            setMessages((prevMessages)=>([...prevMessages,aiMessage]))
            setIsLoading(false)

        },1500)
        setMessages((prevMessages)=>[...prevMessages,newMessage])


    }
  return (
    <main>
        <ChatHeader/>
        <ChatMessages messages={messages} isLoading={isLoading}/>
        <ChatInput onSendMessage={handleSendMesssage}/>
    </main>
  )
}

export default Chat
