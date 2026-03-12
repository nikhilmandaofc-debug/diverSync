import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import "./KeySignals.css"

export default function KeySignals(){

const [documents,setDocuments] = useState([])
const [selectedDoc,setSelectedDoc] = useState(null)

useEffect(()=>{

const storedDocs = JSON.parse(localStorage.getItem("esgHistory")) || []

setDocuments(storedDocs)

if(storedDocs.length > 0){
setSelectedDoc(storedDocs[0])
}

},[])

const signalIcons = {
carbon_targets:"🌍",
water_management:"💧",
waste_management:"♻️",
labor_policies:"👥",
diversity_inclusion:"🤝",
governance_policies:"🏛️"
}

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="signals-container">

{/* LEFT PANEL */}

<div className="documents-panel">

<h2>Analyzed Documents</h2>

{documents.length === 0 && (
<p className="empty-msg">No documents analyzed yet</p>
)}

{documents.map((doc)=>(
<div
key={doc.id}
className={`document-card ${
selectedDoc?.id === doc.id ? "active-doc" : ""
}`}
onClick={()=>setSelectedDoc(doc)}
>

<div className="doc-left">

<div className="doc-icon">📄</div>

<div>

<div className="doc-name">
{doc.filename}
</div>

<div className="doc-date">
{doc.date}
</div>

</div>

</div>

<div className="doc-arrow">›</div>

</div>
))}

</div>


{/* RIGHT PANEL */}

<div className="signals-panel">

{selectedDoc ? (

<>

<div className="signals-header">

<h2 className="doc-title">
{selectedDoc.filename}
</h2>

<p className="doc-meta">
ESG signals extracted from uploaded report
</p>

</div>


{/* SIGNAL CARDS */}

<div className="signals-grid">

{Object.entries(selectedDoc.analysis).map(([key,value])=>(
<div className="signal-card" key={key}>

<div className="signal-icon">
{signalIcons[key] || "📊"}
</div>

<div>

<div className="signal-title">
{key.replace(/_/g," ").toUpperCase()}
</div>

<div className="signal-value">

{typeof value === "object"
? Object.entries(value).map(([subKey,subVal])=>(
<div key={subKey} style={{marginBottom:"6px"}}>
<strong>{subKey.replace(/_/g," ")}:</strong> {subVal}
</div>
))
: value}

</div>

</div>

</div>
))}

</div>

</>

):(

<div className="empty-signals">
Select a document to view ESG signals
</div>

)}

</div>

</div>

</div>

)

}