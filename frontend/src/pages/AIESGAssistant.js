import { useState, useEffect } from "react"
import Sidebar from "../components/Sidebar"
import "./AIESGAssistant.css"

export default function AIESGAssistant(){

const [documents,setDocuments] = useState([])
const [selectedDoc,setSelectedDoc] = useState("")
const [messages,setMessages] = useState([])
const [input,setInput] = useState("")
const [loading,setLoading] = useState(false)

useEffect(()=>{

const storedDocs = JSON.parse(localStorage.getItem("esgHistory")) || []

setDocuments(storedDocs)

if(storedDocs.length > 0){
setSelectedDoc(storedDocs[0].filename)
}

},[])


async function sendMessage(){

if(!input.trim()) return

const userMsg = { role:"user", content:input }

setMessages(prev => [...prev, userMsg])
setInput("")
setLoading(true)

try{

const res = await fetch("http://localhost:8000/chat-pdf",{
method:"POST",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify({
question:input,
document:selectedDoc
})
})

const data = await res.json()

const aiMsg = {
role:"ai",
content:data.answer
}

setMessages(prev => [...prev, aiMsg])

}catch(err){
console.error(err)
}

setLoading(false)

}


return(

<div className="dashboard-layout">

<Sidebar/>

<div className="assistant-page">

<h1 className="assistant-title">AI ESG Assistant</h1>

<div className="doc-select">

<label>Select Document</label>

<select
value={selectedDoc}
onChange={(e)=>setSelectedDoc(e.target.value)}
>
{documents.map(doc=>(
<option key={doc.id} value={doc.filename}>
{doc.filename}
</option>
))}
</select>

</div>


<div className="chat-card">

{/* HEADER */}

<div className="chat-header">
💬 ESG Assistant
</div>


{/* MESSAGES */}

<div className="chat-messages">

{messages.length === 0 && (
<div className="chat-empty">

<div>🤖 Ask questions about the ESG report</div>

<div className="suggested">

<button onClick={()=>setInput("What are the carbon emission reduction targets?")}>
Carbon targets
</button>

<button onClick={()=>setInput("Summarize the water management strategy.")}>
Water management
</button>

<button onClick={()=>setInput("What waste reduction initiatives are mentioned?")}>
Waste management
</button>

<button onClick={()=>setInput("What labor safety or employee wellbeing policies exist?")}>
Labor policies
</button>

<button onClick={()=>setInput("What diversity and inclusion goals are mentioned?")}>
Diversity
</button>

<button onClick={()=>setInput("How is ESG governance structured?")}>
Governance
</button>

</div>

</div>
)}

{messages.map((msg,i)=>(
<div
key={i}
className={
msg.role === "user"
? "chat-row user"
: "chat-row ai"
}
>

<div className="chat-bubble">
{msg.content}
</div>

</div>
))}

{loading && (
<div className="chat-row ai">
<div className="chat-bubble">Thinking...</div>
</div>
)}

</div>


{/* INPUT */}

<div className="chat-input">

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
onKeyDown={(e)=> e.key === "Enter" && sendMessage()}
placeholder="Ask ESG questions..."
/>

<button onClick={sendMessage}>
➤
</button>

</div>

</div>

</div>

</div>

)

}