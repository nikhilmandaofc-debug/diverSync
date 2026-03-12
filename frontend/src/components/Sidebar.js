import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
FaUpload,
FaSearch,
FaLeaf,
FaRobot,
FaChartBar,
FaBars
} from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";

import "./Sidebar.css";

export default function Sidebar(){

const [collapsed,setCollapsed] = useState(false)
const navigate = useNavigate()
const handleLogout = () => {

    localStorage.clear()
    
    navigate("/login")
    
    }
return(

<div className={collapsed ? "sidebar collapsed" : "sidebar"}>

<div className="sidebar-header">

<h2 className="logo">
{collapsed ? "SA" : "SustainAI"}
</h2>

<FaBars
className="collapse-btn"
onClick={()=>setCollapsed(!collapsed)}
/>

</div>

<ul>

<li>
<NavLink to="/upload">
<FaUpload/>
{!collapsed && <span>Upload Documents</span>}
</NavLink>
</li>

<li>
<NavLink to="/key-signals">
<FaSearch/>
{!collapsed && <span>Key Signals</span>}
</NavLink>
</li>

<li>
<NavLink to="/scorecard">
<FaLeaf/>
{!collapsed && <span>ESG Scorecard</span>}
</NavLink>
</li>

<li>
<NavLink to="/assistant">
<FaRobot/>
{!collapsed && <span>AI ESG Assistant</span>}
</NavLink>
</li>

{/* <li>
<NavLink to="/recommendations">
<FaRobot/>
{!collapsed && <span>AI Recommendations</span>}
</NavLink>
</li> */}

<li>
<NavLink to="/analytics">
<FaChartBar/>
{!collapsed && <span>Analytics</span>}
</NavLink>
</li>

</ul>

{/* LOGOUT */}

<div className="logout-section">

<button onClick={handleLogout} className="logout-btn">

<FaSignOutAlt/>

{!collapsed && <span>Logout</span>}

</button>

</div>

</div>

)
}