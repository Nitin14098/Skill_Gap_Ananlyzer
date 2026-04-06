import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Target, BookOpen, Calendar, TrendingUp, User, Award } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/app/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/app/analysis', name: 'Skill Analysis', icon: <Target size={20} /> },
  { path: '/app/learning', name: 'Learning', icon: <BookOpen size={20} /> },
  { path: '/app/planner', name: 'Planner', icon: <Calendar size={20} /> },
  { path: '/app/progress', name: 'Progress', icon: <TrendingUp size={20} /> },
  { path: '/app/gamification', name: 'Gamification', icon: <Award size={20} /> },
  { path: '/app/profile', name: 'Profile', icon: <User size={20} /> },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Target size={24} color="var(--primary)" />
        </div>
        <h2>SkillGap</h2>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="job-ready-badge">
          <TrendingUp size={16} />
          <span>70% Job Ready</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
