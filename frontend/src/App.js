import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

/* MAIN DASHBOARD LAYOUT */
import MainDashboard from "./pages/MainDashboard";

/* DASHBOARD PAGES */
import UploadDocuments from "./pages/UploadDocuments";
import KeySignals from "./pages/KeySignals";
import ESGScorecard from "./pages/ESGScorecard";
import AIRecommendations from "./pages/AIRecommendations";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";

import AIESGAssistant from "./pages/AIESGAssistant"

import { useEffect } from "react";

function App() {
    useEffect(() => {

        localStorage.clear()
      
      }, [])

return (

<Router>

{/* ROUTES */}
<Routes>

<Route path="/" element={<LandingPage />} />

<Route path="/login" element={<LoginPage />} />

<Route path="/dashboard" element={<MainDashboard />} />

<Route path="/upload" element={<UploadDocuments />} />

<Route path="/key-signals" element={<KeySignals />} />

<Route path="/scorecard" element={<ESGScorecard />} />

<Route path="/recommendations" element={<AIRecommendations />} />

<Route path="/analytics" element={<AnalyticsDashboard />} />

<Route path="/assistant" element={<AIESGAssistant />} />

</Routes>

</Router>

);

}

export default App;