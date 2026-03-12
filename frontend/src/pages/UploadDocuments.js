import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import "./UploadDocuments.css"

export default function UploadDocuments(){

const [file,setFile] = useState(null)
const [company,setCompany] = useState("")
const [industry,setIndustry] = useState("")
const [loading,setLoading] = useState(false)

const navigate = useNavigate()

const handleFileChange = (e)=>{
setFile(e.target.files[0])
}

const handleUpload = async () => {

if(!file){
alert("Please upload a PDF file")
return
}

const formData = new FormData()
formData.append("file",file)
formData.append("company",company)
formData.append("industry",industry)

try{

setLoading(true)

const response = await fetch("http://localhost:8000/upload",{
method:"POST",
body:formData
})

const data = await response.json()

/* Parse analysis if string */

let analysisData = data.analysis

if(typeof analysisData === "string"){

try{

analysisData = JSON.parse(analysisData)

}catch(e){

console.warn("Invalid JSON from AI, storing raw text")

analysisData = {
raw_response: data.analysis
}

}

}

/* Save history */

let history = JSON.parse(localStorage.getItem("esgHistory")) || []

const newDoc = {
id: Date.now(),
filename: data.filename,
analysis: analysisData,
company: company,
industry: industry,
date: new Date().toLocaleString()
}

history.unshift(newDoc)

localStorage.setItem("esgHistory",JSON.stringify(history))

/* Navigate */

navigate("/key-signals",{state:{docId:newDoc.id}})

}catch(error){

console.error(error)
alert("Upload failed")

}

setLoading(false)

}

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="upload-main">

<div className="upload-container">

<h1 className="upload-title">Upload ESG Documents</h1>

<p className="upload-subtitle">
Upload supplier ESG reports, sustainability policies, or audit documents.
Our AI will analyze them and extract key sustainability signals.
</p>

<div className="form-section">

<div className="form-group">
<label>Company Name</label>
<input
placeholder="Enter supplier company name"
value={company}
onChange={(e)=>setCompany(e.target.value)}
/>
</div>

<div className="form-group">
<label>Industry</label>
<select
value={industry}
onChange={(e)=>setIndustry(e.target.value)}
>
<option>Select Industry</option>
<option>Manufacturing</option>
<option>Energy</option>
<option>Technology</option>
<option>Retail</option>
<option>Banking</option>
<option>Other</option>
</select>
</div>

</div>

<div className="upload-box">

<input
type="file"
onChange={handleFileChange}
accept=".pdf"
id="file-upload"
hidden
/>

<label htmlFor="file-upload" className="upload-area">

<div className="upload-icon">📄</div>

<h3>Drag & Drop ESG Report</h3>

<p>or click to browse PDF files</p>

</label>

</div>

{file && (
<div className="file-preview">

<p>Uploaded File:</p>

<span>{file.name}</span>

</div>
)}

<button
className="upload-button"
onClick={handleUpload}
>

{loading ? "Analyzing..." : "Analyze Document with AI"}

</button>

</div>

</div>

</div>

)

}