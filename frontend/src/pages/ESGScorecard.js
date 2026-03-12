import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import "./ESGScorecard.css"

export default function ESGScorecard(){

const [documents,setDocuments] = useState([])
const [selectedDoc,setSelectedDoc] = useState(null)

useEffect(()=>{

const storedDocs = JSON.parse(localStorage.getItem("esgHistory")) || []

setDocuments(storedDocs)

if(storedDocs.length > 0){
setSelectedDoc(storedDocs[0])
}

},[])

function calculateScores(analysis){

if(!analysis) return {E:0,S:0,G:0,overall:0}

const environmental = [
analysis.carbon_targets,
analysis.water_management,
analysis.waste_management
]

const social = [
analysis.labor_policies,
analysis.diversity_inclusion
]

const governance = [
analysis.governance_policies
]

const score = arr =>
arr.filter(v => v && v !== "Not reported").length

const E = score(environmental) * 33
const S = score(social) * 50
const G = score(governance) * 100

const overall = Math.round((E + S + G) / 3)

return {E,S,G,overall}

}

const scores = calculateScores(selectedDoc?.analysis)

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="scorecard-container">

{/* LEFT DOCUMENT LIST */}

<div className="documents-panel">

<h2>Documents</h2>

{documents.map(doc => (

<div
key={doc.id}
className={`document-card ${
selectedDoc?.id === doc.id ? "active-doc" : ""
}`}
onClick={()=>setSelectedDoc(doc)}
>

<div className="doc-name">{doc.filename}</div>
<div className="doc-date">{doc.date}</div>

</div>

))}

</div>


{/* SCOREBOARD */}

<div className="scoreboard">

<h1>ESG Scorecard</h1>

{selectedDoc && (
<p className="score-subtitle">
Scores calculated from: {selectedDoc.filename}
</p>
)}

<div className="score-grid">

<div className="score-card environmental">
<div className="score-label">Environmental</div>
<div className="score-value">{scores.E}</div>
</div>

<div className="score-card social">
<div className="score-label">Social</div>
<div className="score-value">{scores.S}</div>
</div>

<div className="score-card governance">
<div className="score-label">Governance</div>
<div className="score-value">{scores.G}</div>
</div>

<div className="score-card overall">
<div className="score-label">Overall ESG</div>
<div className="score-value">{scores.overall}</div>
</div>

</div>

</div>

</div>

</div>

)

}