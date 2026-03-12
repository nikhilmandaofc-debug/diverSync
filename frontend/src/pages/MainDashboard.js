import Sidebar from "../components/Sidebar"
import "./Dashboard.css"

export default function MainDashboard(){

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="dashboard-main">

<div className="dashboard-content">

<h1 className="dashboard-title">
Sustainability Risk Intelligence
</h1>

<p className="dashboard-subtitle">
AI-powered supplier ESG risk monitoring and sustainability insights
</p>

<div className="cards">

<div className="card">
<h3>Total Suppliers</h3>
<p className="card-number">120</p>
</div>

<div className="card">
<h3>High Risk Suppliers</h3>
<p className="card-number risk">14</p>
</div>

<div className="card">
<h3>Average ESG Score</h3>
<p className="card-number">74</p>
</div>

<div className="card">
<h3>Documents Processed</h3>
<p className="card-number">340</p>
</div>

</div>

<div className="ai-panel">

<h2>AI Sustainability Assistant</h2>

<p>
Ask questions about supplier ESG risk, sustainability insights,
or improvement recommendations.
</p>

<input
className="chat-input"
placeholder="Ask AI: Why did supplier score low on environment?"
/>

</div>

</div>

</div>

</div>

)

}