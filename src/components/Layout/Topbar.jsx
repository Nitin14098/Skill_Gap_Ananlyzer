import React from 'react';
import { Bell, Search, Flame } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Topbar.css';

const Topbar = () => {
  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={20} className="search-icon" />
        <input type="text" placeholder="Search skills, courses..." />
      </div>
      
      <div className="topbar-actions">
        <div className="streak-badge" title="7 Day Streak">
          <Flame size={20} color="var(--warning)" />
          <span>7</span>
        </div>
        
        <div className="icon-btn-container" style={{display: 'flex', gap: '0.5rem'}}>
          <ThemeToggle />
          <button className="icon-btn">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
        </div>
        
        <div className="user-profile-menu">
          <img src="https://ui-avatars.com/api/?name=Student+User&background=eff6ff&color=1d4ed8" alt="Profile" className="avatar" />
          <div className="user-info">
            <span className="user-name">Alex M.</span>
            <span className="user-role">SDE Aspirant</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
