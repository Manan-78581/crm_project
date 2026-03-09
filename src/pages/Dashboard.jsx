import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, Clock, Calendar, CheckCircle, TrendingUp, Shield, UserPlus, AlertTriangle, Plus } from 'lucide-react';
import { leadSources } from '../utils/dummyData';
import './Dashboard.css';

const StatCard = ({ item }) => {
    const Icon = {
        'users': Users,
        'clock': Clock,
        'calendar': Calendar,
        'check': CheckCircle,
        'trending-up': TrendingUp,
        'shield': Shield,
        'user-plus': UserPlus,
        'alert-triangle': AlertTriangle
    }[item.icon];

    return (
        <div className="stat-card">
            <div className="stat-header">
                <div className={`icon-box ${item.trend}`}>
                    {Icon && <Icon size={18} />}
                </div>
                <div className={`trend-badge ${item.trend}`}>
                    {item.trend === 'up' ? <ArrowUpRight size={12} /> : item.trend === 'down' ? <ArrowDownRight size={12} /> : null}
                    <span>{item.change}</span>
                </div>
            </div>
            <div className="stat-body">
                <h3>{item.value}</h3>
                <p>{item.label}</p>
            </div>
        </div>
    );
};

const PIPELINE_STAGES = [
    'New Lead',
    'Contacted',
    'Requirement Collected',
    'Property Suggested',
    'Visit Scheduled',
    'Visit Completed',
    'Booked',
    'Lost'
];

const Dashboard = ({ leads, onNavigate }) => {
    // Compute dynamic stats
    const totalLeads = leads.length;
    const visitsScheduled = leads.filter(l => l.status === 'Visit Scheduled' || (l.visits && l.visits.length > 0)).length;
    const bookingsConfirmed = leads.filter(l => l.status === 'Booked').length;
    const convRate = totalLeads > 0 ? ((bookingsConfirmed / totalLeads) * 100).toFixed(1) : 0;

    // Compute pipeline distribution
    const pipelineCounts = leads.reduce((acc, lead) => {
        acc[lead.status] = (acc[lead.status] || 0) + 1;
        return acc;
    }, {});

    const dynamicPipelineData = PIPELINE_STAGES.map(stage => ({
        stage: stage.replace(' Lead', ''),
        count: pipelineCounts[stage] || 0
    }));

    // Identify leads needing follow-up (inactive for > 24h)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const inactiveLeads = leads.filter(l => {
        const lastActivity = new Date(l.lastActivity);
        return lastActivity < oneDayAgo && l.status !== 'Booked' && l.status !== 'Lost';
    });

    const dynamicStats = [
        { label: 'Total Leads Received', value: totalLeads, change: '+ 12%', trend: 'up', icon: 'users' },
        { label: 'Visits Scheduled', value: visitsScheduled, change: '+ 15%', trend: 'up', icon: 'calendar' },
        { label: 'Bookings Confirmed', value: bookingsConfirmed, change: '+ 22%', trend: 'up', icon: 'check' },
        { label: 'Lead Conversion Rate', value: `${convRate}%`, change: '+ 5%', trend: 'up', icon: 'trending-up' },
    ];

    return (
        <div className="dashboard-page">
            <div className="stats-grid">
                {dynamicStats.map((stat, i) => (
                    <StatCard key={i} item={stat} />
                ))}
            </div>

            <div className="charts-row">
                <div className="chart-container pipeline-chart" onClick={() => onNavigate('Pipeline')} style={{ cursor: 'pointer' }}>
                    <div className="chart-header">
                        <h3>Pipeline Distribution</h3>
                    </div>
                    <div className="chart-body">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={dynamicPipelineData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="stage"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6b7280', fontSize: 10 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="count" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-container source-chart">
                    <div className="chart-header">
                        <h3>Lead Sources</h3>
                    </div>
                    <div className="chart-body">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={leadSources}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {leadSources.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="source-legend">
                            {leadSources.map((s, i) => (
                                <div key={i} className="legend-item">
                                    <span className="dot" style={{ backgroundColor: s.color }}></span>
                                    <span>{s.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="info-row">
                <div className="info-card attention-card">
                    <div className="card-header">
                        <h3>Follow-up Reminders</h3>
                        <span className="count-badge">{inactiveLeads.length}</span>
                    </div>
                    {inactiveLeads.length === 0 ? (
                        <div className="empty-state">No pending follow-ups</div>
                    ) : (
                        <div className="list-content">
                            {inactiveLeads.map((item, i) => (
                                <div key={i} className="list-item">
                                    <div className="item-main">
                                        <p className="item-name">{item.name}</p>
                                        <p className="item-sub">{item.agent} • Inactive for 24h+</p>
                                    </div>
                                    <div className="item-meta">
                                        <button
                                            className="reminder-btn"
                                            onClick={() => alert(`Reminder sent to ${item.agent} regarding ${item.name}`)}
                                            style={{
                                                padding: '6px 12px',
                                                fontSize: '11px',
                                                background: 'rgba(242, 123, 33, 0.1)',
                                                color: 'var(--accent)',
                                                borderRadius: '6px',
                                                fontWeight: '600'
                                            }}
                                        >
                                            Remind Agent
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="info-card hot-leads-card">
                    <div className="card-header">
                        <h3>Recent Activity</h3>
                        <span className="tag">Latest 5</span>
                    </div>
                    <div className="list-content">
                        {leads.slice(0, 5).map((item, i) => (
                            <div key={i} className="list-item" onClick={() => onNavigate('Pipeline')} style={{ cursor: 'pointer' }}>
                                <div className="item-main">
                                    <p className="item-name">{item.name}</p>
                                    <p className="item-sub">{item.source} • {item.agent}</p>
                                </div>
                                <div className="item-score">
                                    <span className="score-value" style={{ color: 'var(--accent)', fontSize: '12px', fontWeight: '600' }}>
                                        {item.status.replace(' Lead', '')}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <button className="fab" onClick={() => onNavigate('Capture')}>
                <Plus size={24} />
            </button>
        </div>
    );
};

export default Dashboard;
