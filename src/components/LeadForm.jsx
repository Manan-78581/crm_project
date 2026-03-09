import React, { useState } from 'react';
import { initialLeads, agents, PIPELINE_STAGES } from '../utils/dummyData';
import './LeadForm.css';

const LeadForm = ({ onLeadCapture }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        source: 'Website Form'
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simulate Automatic Lead Assignment (Round Robin)
        // In a real app, this would be on the server
        const agentIndex = Math.floor(Math.random() * agents.length);
        const assignedAgent = agents[agentIndex];

        const newLead = {
            id: `L-${Date.now().toString().slice(-4)}`,
            ...formData,
            timestamp: new Date().toISOString(),
            agent: assignedAgent,
            status: 'New Lead',
            location: 'TBD',
            lastActivity: new Date().toISOString(),
            tags: ['New'],
            visits: []
        };

        onLeadCapture(newLead);
        setFormData({ name: '', phone: '', source: 'Website Form' });
        alert(`Lead captured and assigned to ${assignedAgent}!`);
    };

    return (
        <div className="lead-form-container">
            <div className="form-card glass">
                <h2>Capture New Lead</h2>
                <p>Simulate a form submission from any source</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter customer name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 XXXXX XXXXX"
                        />
                    </div>

                    <div className="form-group">
                        <label>Lead Source</label>
                        <select
                            value={formData.source}
                            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                        >
                            <option value="Website Form">Website Form</option>
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="Instagram">Instagram</option>
                            <option value="Phone Call">Phone Call</option>
                            <option value="Tally Form">Tally Form</option>
                        </select>
                    </div>

                    <button type="submit" className="submit-btn">Capture Lead</button>
                </form>
            </div>
        </div>
    );
};

export default LeadForm;
