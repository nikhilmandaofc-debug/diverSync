import { useState } from "react"
import "./AIChatbot.css"

export default function AIChatbot(){

const [messages,setMessages] = useState([])
const [input,setInput] = useState("")
const [loading,setLoading] = useState(false)

async function sendMessage(){

if(!input.trim()) return

const userMessage = {role:"user",content:input}

setMessages(prev => [...prev,userMessage])
setInput("")
setLoading(true)

try{

const res = await fetch("http://localhost:8000/chat-rag",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({question:input})
})

const data = await res.json()

const aiMessage = {
role:"ai",
content:data.answer
}

setMessages(prev => [...prev,aiMessage])

}catch(err){
console.error(err)
}

setLoading(false)

}

return(

<div className="chatbot-container">

<div className="chat-header">
AI ESG Assistant
</div>

<div className="chat-messages">

{messages.map((msg,index)=>(
<div
key={index}
className={
msg.role === "user"
? "chat-message user"
: "chat-message ai"
}
>
{msg.content}
</div>
))}

{loading && (
<div className="chat-message ai">
Thinking...
</div>
)}

</div>

<div className="chat-input">

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="Ask ESG questions..."
/>

<button onClick={sendMessage}>
Send
</button>

</div>

</div>

)

}