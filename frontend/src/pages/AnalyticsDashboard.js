import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import "./AnalyticsDashboard.css"

import {
LineChart,
Line,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
ResponsiveContainer,
BarChart,
Bar,
PieChart,
Pie,
Cell,
RadarChart,
Radar,
PolarGrid,
PolarAngleAxis,
PolarRadiusAxis
} from "recharts"

export default function AnalyticsDashboard(){

const [documents,setDocuments] = useState([])

useEffect(()=>{

const storedDocs = JSON.parse(localStorage.getItem("esgHistory")) || []
setDocuments(storedDocs)

},[])


/* ESG SCORE CALCULATION */

function calculateScores(analysis){

if(!analysis) return {E:0,S:0,G:0,overall:0}

const environmental=[
analysis.carbon_targets,
analysis.water_management,
analysis.waste_management
]

const social=[
analysis.labor_policies,
analysis.diversity_inclusion
]

const governance=[
analysis.governance_policies
]

const score=arr=>arr.filter(v=>v && v!=="Not reported").length

const E=score(environmental)*33
const S=score(social)*50
const G=score(governance)*100

const overall=Math.round((E+S+G)/3)

return{E,S,G,overall}

}


/* KPI METRICS */

const scores=documents.map(d=>calculateScores(d.analysis))

const avgScore=
scores.length>0
?Math.round(scores.reduce((a,b)=>a+b.overall,0)/scores.length)
:0

const riskFlags=documents.filter(d=>
Object.values(d.analysis).includes("Not reported")
).length


/* TREND CHART DATA */

const trendData=documents.map(doc=>{
const s=calculateScores(doc.analysis)

return{
name:doc.filename.substring(0,10),
score:s.overall
}
})


/* CATEGORY TOTALS */

let E=0,S=0,G=0

scores.forEach(s=>{
E+=s.E
S+=s.S
G+=s.G
})

const categoryData=[
{name:"Environmental",value:E},
{name:"Social",value:S},
{name:"Governance",value:G}
]


/* SIGNAL COVERAGE */

let reported=0
let missing=0

documents.forEach(doc=>{
Object.values(doc.analysis).forEach(v=>{
if(v && v!=="Not reported") reported++
else missing++
})
})

const coverageData=[
{name:"Reported",value:reported},
{name:"Missing",value:missing}
]

const COLORS=["#22c55e","#ef4444"]


/* RADAR DATA */

const radarData=[
{subject:"Environmental",score:E},
{subject:"Social",score:S},
{subject:"Governance",score:G}
]


/* SUPPLIER COMPARISON */

const supplierData=documents.map(doc=>{
const s=calculateScores(doc.analysis)

return{
name:doc.filename.substring(0,8),
score:s.overall
}
})


return(

<div className="dashboard-layout">

<Sidebar/>

<div className="analytics-container">

<h1 className="analytics-title">ESG Analytics</h1>


{/* KPI CARDS */}

<div className="kpi-grid">

<div className="kpi-card">
<h3>Total Documents</h3>
<p>{documents.length}</p>
</div>

<div className="kpi-card">
<h3>Average ESG Score</h3>
<p>{avgScore}</p>
</div>

<div className="kpi-card">
<h3>Risk Flags</h3>
<p>{riskFlags}</p>
</div>

</div>


{/* TREND CHART */}

<div className="chart-card">

<h2>ESG Score Trend</h2>

<ResponsiveContainer width="100%" height={300}>

<LineChart data={trendData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>
<YAxis/>

<Tooltip
contentStyle={{
background:"#ffffff",
border:"1px solid #e6eaf2",
borderRadius:"8px"
}}
/>

<Line
type="monotone"
dataKey="score"
stroke="#3b82f6"
strokeWidth={3}
dot={{ r:5 }}
isAnimationActive={true}
animationDuration={800}
/>

</LineChart>

</ResponsiveContainer>

</div>


{/* RADAR CHART */}

<div className="chart-card">

<h2>ESG Radar</h2>

<ResponsiveContainer width="100%" height={350}>

<RadarChart data={radarData}>

<PolarGrid/>
<PolarAngleAxis dataKey="subject"/>
<PolarRadiusAxis/>

<Radar
dataKey="score"
stroke="#3b82f6"
fill="#3b82f6"
fillOpacity={0.6}
isAnimationActive={true}
animationDuration={900}
/>

</RadarChart>

</ResponsiveContainer>

</div>


{/* CATEGORY + COVERAGE */}

<div className="charts-row">

<div className="chart-card">

<h2>Category Breakdown</h2>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={categoryData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>

<Tooltip
contentStyle={{
background:"#ffffff",
border:"1px solid #e6eaf2",
borderRadius:"8px"
}}
/>

<Bar
dataKey="value"
fill="#3b82f6"
radius={[6,6,0,0]}
isAnimationActive={true}
animationDuration={900}
/>

</BarChart>

</ResponsiveContainer>

</div>


<div className="chart-card">

<h2>Signal Coverage</h2>

<ResponsiveContainer width="100%" height={300}>

<PieChart>

<Pie
data={coverageData}
dataKey="value"
outerRadius={100}
label
isAnimationActive={true}
animationDuration={900}
>

{coverageData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index]} />
))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>

</div>


{/* SUPPLIER COMPARISON */}

<div className="chart-card">

<h2>Supplier ESG Comparison</h2>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={supplierData}>

<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>

<Tooltip/>

<Bar
dataKey="score"
fill="#6366f1"
radius={[6,6,0,0]}
isAnimationActive={true}
animationDuration={900}
/>

</BarChart>

</ResponsiveContainer>

</div>


{/* RISK FLAGS */}

<div className="chart-card">

<h2>Risk Flags</h2>

<ul className="risk-list">

{documents.map(doc=>{

const risks=Object.entries(doc.analysis)
.filter(([k,v])=>v==="Not reported")

if(risks.length===0) return null

return(
<li key={doc.id}>
⚠ {doc.filename} — {risks.length} missing ESG signals
</li>
)

})}

</ul>

</div>


</div>

</div>

)

}