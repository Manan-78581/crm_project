import React from 'react';
import {
    LayoutDashboard,
    Users,
    GitBranch,
    MousePointerClick,
    MessageSquare,
    Calendar,
    BarChart3,
    History,
    UserSquare2,
    Package,
    Clock,
    Zap,
    Sun,
    Settings,
    MoreVertical
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activePage, onPageChange }) => {
    const menuGroups = [
        {
            label: 'DEMAND',
            items: [
                { icon: LayoutDashboard, label: 'Dashboard' },
                { icon: Users, label: 'Leads' },
                { icon: GitBranch, label: 'Pipeline' },
                { icon: MousePointerClick, label: 'Visits' },
                { icon: MessageSquare, label: 'Messages' },
                { icon: Calendar, label: 'Bookings' },
                { icon: BarChart3, label: 'Analytics' },
                { icon: History, label: 'Historical' },
            ]
        },
        {
            label: 'SUPPLY',
            items: [
                { icon: UserSquare2, label: 'Owners' },
                { icon: Package, label: 'Inventory' },
                { icon: Clock, label: 'Availability' },
                { icon: Zap, label: 'Effort' },
                { icon: Sun, label: 'Matching' },
                { icon: Sun, label: 'Light' },
                { icon: Settings, label: 'Settings' },
            ]
        }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">G</div>
                    <div className="logo-text">
                        <h3>Gharpayy</h3>
                        <span>Booking OS</span>
                    </div>
                </div>
            </div>

            <div className="sidebar-content">
                {menuGroups.map((group, idx) => (
                    <div key={idx} className="menu-group">
                        <span className="group-label">{group.label}</span>
                        <ul className="menu-list">
                            {group.items.map((item, i) => (
                                <li
                                    key={i}
                                    className={`menu-item ${activePage === item.label ? 'active' : ''}`}
                                    onClick={() => onPageChange(item.label)}
                                >
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="sidebar-footer">
                <div className="user-profile" onClick={() => alert('User Settings coming soon')}>
                    <div className="user-avatar">A</div>
                    <div className="user-info">
                        <p className="user-name">Admin</p>
                        <p className="user-email">admin@gharpayy.com</p>
                    </div>
                    <MoreVertical
                        size={16}
                        className="more-icon"
                        onClick={(e) => {
                            e.stopPropagation();
                            alert('Profile Menu');
                        }}
                    />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
