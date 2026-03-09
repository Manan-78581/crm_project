import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Pipeline from './pages/Pipeline';
import LeadForm from './components/LeadForm';
import Leads from './pages/Leads';
import PlaceholderView from './components/PlaceholderView';
import { initialLeads } from './utils/dummyData';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('Overview');
  const [leads, setLeads] = useState(initialLeads);

  const handleLeadCapture = (newLead) => {
    setLeads([newLead, ...leads]);
    setCurrentPage('Pipeline');
  };

  const updateLeadStatus = (leadId, newStatus) => {
    setLeads(leads.map(lead => lead.id === leadId ? { ...lead, status: newStatus, lastActivity: new Date().toISOString() } : lead));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'Overview': return <Dashboard leads={leads} onNavigate={(page) => setCurrentPage(page)} />;
      case 'Leads List': return <Leads leads={leads} />;
      case 'Pipeline': return <Pipeline leads={leads} onUpdateStatus={updateLeadStatus} />;
      case 'Capture': return <LeadForm onLeadCapture={handleLeadCapture} />;
      default: return <PlaceholderView title={currentPage} />;
    }
  };

  // Maps sidebar labels to internal view names
  const navMappings = {
    'Dashboard': 'Overview',
    'Leads': 'Leads List',
    'Pipeline': 'Pipeline',
    'Visits': 'Visits Management',
    'Messages': 'Communication',
    'Bookings': 'Reservations',
    'Analytics': 'Reports',
    'Historical': 'Archive',
    'Owners': 'Owner Management',
    'Inventory': 'Inventory List',
    'Availability': 'Calendar',
    'Effort': 'Sales Effort',
    'Matching': 'Lead Matching',
    'Light': 'System Mode',
    'Settings': 'Configurations'
  };

  const reverseMappings = Object.entries(navMappings).reduce((acc, [label, view]) => {
    acc[view] = label;
    return acc;
  }, {});

  return (
    <>
      <Sidebar
        activePage={reverseMappings[currentPage] || 'Dashboard'}
        onPageChange={(label) => {
          if (label === 'Leads') {
            // For MVP, Leads button goes to List, but we can also have a 'Capture' option
            setCurrentPage('Leads List');
          } else {
            setCurrentPage(navMappings[label] || 'Overview');
          }
        }}
      />
      <main className="main-content">
        <Navbar
          title={currentPage}
          subtitle={`Gharpayy CRM - ${currentPage}`}
        />
        {renderPage()}
      </main>
    </>
  );
}

export default App;
