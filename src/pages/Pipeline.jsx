import React from 'react';
import { Plus, MoreHorizontal, User, Calendar, MapPin, ChevronRight, ChevronLeft, Clock } from 'lucide-react';
import { PIPELINE_STAGES } from '../utils/dummyData';
import './Pipeline.css';

const PipelineCard = ({ lead, onMove }) => {
    const currentStageIndex = PIPELINE_STAGES.indexOf(lead.status);

    return (
        <div className="pipeline-card">
            <div className="card-header">
                <div className="card-id">{lead.id}</div>
                <div className="card-actions">
                    {currentStageIndex > 0 && (
                        <button onClick={() => onMove(lead.id, PIPELINE_STAGES[currentStageIndex - 1])} className="nav-btn">
                            <ChevronLeft size={14} />
                        </button>
                    )}
                    {currentStageIndex < PIPELINE_STAGES.length - 1 && (
                        <button onClick={() => onMove(lead.id, PIPELINE_STAGES[currentStageIndex + 1])} className="nav-btn">
                            <ChevronRight size={14} />
                        </button>
                    )}
                </div>
            </div>
            <p className="lead-name">{lead.name}</p>
            <div className="card-details">
                <div className="detail-item">
                    <MapPin size={12} />
                    <span>{lead.location}</span>
                </div>
                <div className="detail-item">
                    <User size={12} />
                    <span>{lead.agent}</span>
                </div>
            </div>
            <div className="card-footer">
                <div className="tag-row">
                    <span className={`tag ${lead.source.toLowerCase().replace(' ', '-')}`}>{lead.source}</span>
                </div>
                <div className="card-date">
                    <Clock size={12} />
                    <span>{new Date(lead.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                </div>
            </div>

            {lead.status === 'Visit Scheduled' && lead.visits.length > 0 && (
                <div className="visit-info">
                    <Calendar size={12} />
                    <span>{lead.visits[0].property} • {lead.visits[0].date}</span>
                </div>
            )}
        </div>
    );
};

const PipelineStage = ({ title, leads, count, onMove }) => (
    <div className="pipeline-stage">
        <div className="stage-header">
            <div className="stage-info">
                <h3>{title}</h3>
                <span className="lead-count">{count}</span>
            </div>
            <button className="add-task-btn">
                <Plus size={16} />
            </button>
        </div>
        <div className="stage-content">
            {leads.length === 0 ? (
                <div className="empty-stage-state">No leads</div>
            ) : (
                leads.map(lead => (
                    <PipelineCard key={lead.id} lead={lead} onMove={onMove} />
                ))
            )}
        </div>
    </div>
);

const Pipeline = ({ leads, onUpdateStatus }) => {
    return (
        <div className="pipeline-page">
            <div className="pipeline-container">
                {PIPELINE_STAGES.map((stage, i) => {
                    const stageLeads = leads.filter(l => l.status === stage);
                    return (
                        <PipelineStage
                            key={i}
                            title={stage}
                            leads={stageLeads}
                            count={stageLeads.length}
                            onMove={onUpdateStatus}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Pipeline;
