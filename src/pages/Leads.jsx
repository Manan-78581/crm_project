import React from 'react';
import { Search, Filter, MoreHorizontal, User, Mail, Phone, Calendar } from 'lucide-react';
import './Leads.css';

const Leads = ({ leads }) => {
    return (
        <div className="leads-page">
            <div className="leads-header">
                <div className="search-box">
                    <Search size={18} />
                    <input type="text" placeholder="Search leads by name, phone or email..." />
                </div>
                <div className="filter-actions">
                    <button className="filter-btn">
                        <Filter size={18} />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            <div className="leads-table-container">
                <table className="leads-table">
                    <thead>
                        <tr>
                            <th>Lead Name</th>
                            <th>Status</th>
                            <th>Source</th>
                            <th>Assigned Agent</th>
                            <th>Created</th>
                            <th>Last Activity</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((lead) => (
                            <tr key={lead.id}>
                                <td>
                                    <div className="lead-identity">
                                        <div className="lead-avatar">{lead.name.charAt(0)}</div>
                                        <div className="lead-info">
                                            <p className="lead-name">{lead.name}</p>
                                            <p className="lead-sub">{lead.phone}</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className={`status-pill ${lead.status.toLowerCase().replace(' ', '-')}`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td>
                                    <span className="source-tag">{lead.source}</span>
                                </td>
                                <td>
                                    <div className="agent-tag">
                                        <User size={14} />
                                        <span>{lead.agent}</span>
                                    </div>
                                </td>
                                <td>{new Date(lead.timestamp).toLocaleDateString()}</td>
                                <td>{new Date(lead.lastActivity).toLocaleDateString()}</td>
                                <td>
                                    <button className="action-btn">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leads;
