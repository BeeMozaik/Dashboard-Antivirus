import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import IncidentDetail from './pages/IncidentDetail';
import Incidents from './pages/Incidents';
import ThreatHunting from './pages/ThreatHunting';
import Architecture from './pages/Architecture';
import Endpoints from './pages/Endpoints';
import NetworkMap from './pages/NetworkMap';
import DataLake from './pages/DataLake';
import Automation from './pages/Automation';
import Policies from './pages/Policies';

import { AppProvider } from './contexts/AppContext';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/incident/:id" element={<IncidentDetail />} />
            <Route path="/hunting" element={<ThreatHunting />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/endpoints" element={<Endpoints />} />
            <Route path="/network" element={<NetworkMap />} />
            <Route path="/datalake" element={<DataLake />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/policies" element={<Policies />} />
            {/* Fallback to Home for other routes in this demo */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}
