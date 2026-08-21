import React, { useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Analyze from './pages/Analyze';
import Results from './pages/Results';
import HowItWorks from './pages/HowItWorks';
import History from './pages/History';
import { DEMO_SCENARIOS } from './data/mockData';

// Use HashRouter for 100% demo reliability without server rewrite config issues
const Router = HashRouter;

function AppContent() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentResult, setCurrentResult] = useState(DEMO_SCENARIOS.advisor);
  const [historyItems, setHistoryItems] = useState([]);
  const navigate = useNavigate();

  const handleScanCompleted = (result) => {
    setCurrentResult(result);
    setHistoryItems((prev) => [
      {
        id: result.id,
        title: result.title,
        type: result.type,
        date: 'Just now',
        score: result.scores.overall,
        threatLevel: result.threatLevel,
        result: result
      },
      ...prev
    ]);
  };

  const handleRunDemoFromDashboard = (scenarioKey) => {
    navigate(`/analyze?demo=${scenarioKey}`);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col antialiased">
      {/* Responsive Sidebar */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <Topbar setMobileOpen={setMobileOpen} />

        {/* Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route 
              path="/" 
              element={<Dashboard onRunDemo={handleRunDemoFromDashboard} />} 
            />
            <Route 
              path="/analyze" 
              element={<Analyze onCompleteScan={handleScanCompleted} />} 
            />
            <Route 
              path="/results" 
              element={<Results currentResult={currentResult} />} 
            />
            <Route 
              path="/how-it-works" 
              element={<HowItWorks />} 
            />
            <Route 
              path="/history" 
              element={
                <History 
                  historyItems={historyItems} 
                  onSelectCase={(res) => setCurrentResult(res)} 
                />
              } 
            />
            {/* Fallback route */}
            <Route 
              path="*" 
              element={<Dashboard onRunDemo={handleRunDemoFromDashboard} />} 
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
