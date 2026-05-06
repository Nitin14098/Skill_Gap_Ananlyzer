import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Bell, Search, Flame, 
  Package, FileCode, LayoutTemplate, Server, Code2, Database, Network, Layers, GitBranch, Play
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Topbar.css';

const ALL_SEARCH_ITEMS = [
  // Site Pages
  { type: 'Page', title: 'Dashboard', keywords: 'home overview stats main', icon: <LayoutTemplate size={16}/>, route: '/app/dashboard', status: 'Page', tagColor: 'tag-green' },
  { type: 'Page', title: 'Learning Hub', keywords: 'courses syllabus roadmap fullstack', icon: <Package size={16}/>, route: '/app/learning', status: 'Page', tagColor: 'tag-green' },
  // Resources / Learning Modules representing "all content"
  { name: 'React', keywords: 'Component-based architecture Video Lectures Mini Projects frontend ui', status: 'Known', icon: <Package size={16}/>, tagColor: 'tag-green' },
  { name: 'JavaScript', keywords: 'ES6+ Async DOM Code Challenges Study Notes js script web', status: 'Known', icon: <FileCode size={16}/>, tagColor: 'tag-green' },
  { name: 'HTML/CSS', keywords: 'Responsive layout grid Design Tasks Cheat Sheet styles markup styling', status: 'Known', icon: <LayoutTemplate size={16}/>, tagColor: 'tag-green' },
  { name: 'Node.js', keywords: 'Server-side architecture Video Lectures Capstone Project backend api server', status: 'Weak', icon: <Server size={16}/>, tagColor: 'tag-yellow' },
  { name: 'TypeScript', keywords: 'Typed JavaScript at scale Theory Notes Exercise ts strictly typed', status: 'Weak', icon: <Code2 size={16}/>, tagColor: 'tag-yellow' },
  { name: 'SQL', keywords: 'Querying and relational data Lab Sessions Cheat Sheets database db rdbms queries', status: 'Weak', icon: <Database size={16}/>, tagColor: 'tag-yellow' },
  { name: 'Data Structures', keywords: 'Lists Trees Algorithms Theory Notes Practice Questions cs computer science array linkedlist', status: 'Missing', icon: <Network size={16}/>, tagColor: 'tag-red' },
  { name: 'System Design', keywords: 'Scalable systems architecture Case Studies Design Challenge scaling load balancer backend', status: 'Missing', icon: <Layers size={16}/>, tagColor: 'tag-red' },
  { name: 'Git', keywords: 'Version control branching Lab Sessions Cheat Sheet github gitlab code repo', status: 'Known', icon: <GitBranch size={16}/>, tagColor: 'tag-green' },
  { name: 'Docker', keywords: 'Containerization orchestration Lab Sessions Mini Project containers devops deploy', status: 'Missing', icon: <Package size={16}/>, tagColor: 'tag-red' }
];

const Topbar = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredItems = ALL_SEARCH_ITEMS.filter(s => {
    const q = query.toLowerCase();
    const nameMatch = (s.name || s.title).toLowerCase().includes(q);
    const keywordsMatch = s.keywords.toLowerCase().includes(q);
    const statusMatch = s.status.toLowerCase().includes(q);
    return nameMatch || keywordsMatch || statusMatch;
  });

  const handleSelect = (item) => {
    if (item.type === 'Page') {
      navigate(item.route);
    } else {
      // Zoom out current view for Learning Hub modules
      document.body.classList.add('zoom-to-module-start');
      
      setTimeout(() => {
         document.body.classList.remove('zoom-to-module-start');
         navigate(`/app/learning?filter=${item.name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}&animate=true`);
      }, 400);
    }
    
    setQuery('');
    setIsFocused(false);
  };

  return (
    <header className="topbar">
      <div className="topbar-search-container" ref={searchRef}>
        <div className="topbar-search">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search skills, courses..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
        </div>
        
        {/* Floating Glassmorphism Dropdown */}
        {isFocused && query.length > 0 && (
          <div className="search-dropdown">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, id) => (
                <div 
                  key={id} 
                  className="search-result-row"
                  onClick={() => handleSelect(item)}
                >
                  <div className="search-result-left">
                    <span className="brand-icon">{item.icon}</span>
                    <span className="topic-name">{item.name || item.title}</span>
                  </div>
                  <div className="search-result-right">
                    <span className={`status-tag ${item.tagColor}`}>{item.status}</span>
                    <span className="quick-start-icon">
                      <Play size={16} />
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="search-no-results">No resources found for "{query}"</div>
            )}
          </div>
        )}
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
