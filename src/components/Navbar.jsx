import React from 'react';
import { Search, Bell, Command } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ title, subtitle }) => {
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm) alert(`Searching for: ${searchTerm}`);
    };

    return (
        <nav className="navbar">
            <div className="nav-left">
                <div className="title-group">
                    <h1>{title}</h1>
                    {subtitle && <p>{subtitle}</p>}
                </div>
            </div>

            <div className="nav-right">
                <form className="search-bar" onSubmit={handleSearch}>
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="search-hint">
                        <Command size={12} />
                        <span>K</span>
                    </div>
                </form>

                <button
                    className="icon-btn"
                    onClick={() => alert('No new notifications')}
                    title="Notifications"
                >
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
