import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Code2, 
  FileCode, 
  LayoutTemplate, 
  Server, 
  Database, 
  Network, 
  Layers, 
  GitBranch, 
  Package, 
  ArrowRight, 
  Video, 
  Layout, 
  FileText, 
  TerminalSquare, 
  Hammer, 
  Award,
  FlaskConical,
  Briefcase
} from 'lucide-react';
import './Learning.css';

const roadmapData = [
  {
    title: "Frontend Development",
    accentColor: "#0ea5e9", // Sky Blue
    bgGlow: "rgba(14, 165, 233, 0.1)",
    columns: 3,
    cards: [
      {
        title: "React",
        subtitle: "Component-based architecture.",
        icon: <Package size={28} />,
        progress: 35,
        progressText: "35% Completed",
        content: [
          { name: "Video Lectures", count: 4, icon: <Video size={16}/> },
          { name: "Mini Projects", count: 2, icon: <Layout size={16}/> }
        ]
      },
      {
        title: "JavaScript",
        subtitle: "ES6+, Async, and DOM.",
        icon: <FileCode size={28} />,
        progress: 10,
        progressText: "10% Completed",
        content: [
          { name: "Code Challenges", count: 8, icon: <TerminalSquare size={16}/> },
          { name: "Study Notes", count: 3, icon: <FileText size={16}/> }
        ]
      },
      {
        title: "HTML/CSS",
        subtitle: "Responsive layout and grid.",
        icon: <LayoutTemplate size={28} />,
        progress: 75,
        progressText: "75% Completed",
        content: [
          { name: "Design Tasks", count: 5, icon: <Hammer size={16}/> },
          { name: "Cheat Sheet", count: 1, icon: <FileText size={16}/> }
        ]
      }
    ]
  },
  {
    title: "Backend & Database",
    accentColor: "#f97316", // Deep Orange
    bgGlow: "rgba(249, 115, 22, 0.1)",
    columns: 3,
    cards: [
      {
        title: "Node.js",
        subtitle: "Server-side architecture.",
        icon: <Server size={28} />,
        progress: 20,
        progressText: "20% Completed",
        content: [
          { name: "Video Lectures", count: 3, icon: <Video size={16}/> },
          { name: "Capstone Project", count: 1, icon: <Award size={16}/> }
        ]
      },
      {
        title: "TypeScript",
        subtitle: "Typed JavaScript at scale.",
        icon: <Code2 size={28} />,
        progress: 0,
        progressText: "0% Completed (New)",
        content: [
          { name: "Theory Notes", count: 6, icon: <FileText size={16}/> },
          { name: "Exercise", count: 1, icon: <TerminalSquare size={16}/> }
        ]
      },
      {
        title: "SQL",
        subtitle: "Querying and relational data.",
        icon: <Database size={28} />,
        progress: 50,
        progressText: "50% Completed",
        content: [
          { name: "Lab Sessions", count: 5, icon: <FlaskConical size={16}/> },
          { name: "Cheat Sheets", count: 2, icon: <FileText size={16}/> }
        ]
      }
    ]
  },
  {
    title: "Core Engineering & Tools",
    accentColor: "#0f766e", // Dark Teal
    bgGlow: "rgba(15, 118, 110, 0.1)",
    columns: 2,
    cards: [
      {
        title: "Data Structures",
        subtitle: "Lists, Trees, and Algorithms.",
        icon: <Network size={28} />,
        progress: 5,
        progressText: "5% Completed",
        content: [
          { name: "Theory Notes", count: 10, icon: <FileText size={16}/> },
          { name: "Practice Questions", count: 20, icon: <TerminalSquare size={16}/> }
        ]
      },
      {
        title: "System Design",
        subtitle: "Scalable systems and architecture.",
        icon: <Layers size={28} />,
        progress: 15,
        progressText: "15% Completed",
        content: [
          { name: "Case Studies", count: 3, icon: <Briefcase size={16}/> },
          { name: "Design Challenge", count: 1, icon: <Hammer size={16}/> }
        ]
      }
    ]
  },
  {
    title: "DevOps & Version Control",
    accentColor: "#9333ea", // Purple
    bgGlow: "rgba(147, 51, 234, 0.1)",
    columns: 2,
    cards: [
      {
        title: "Git",
        subtitle: "Version control and branching.",
        icon: <GitBranch size={28} />,
        progress: 60,
        progressText: "60% Completed",
        content: [
          { name: "Lab Sessions", count: 2, icon: <FlaskConical size={16}/> },
          { name: "Cheat Sheet", count: 1, icon: <FileText size={16}/> }
        ]
      },
      {
        title: "Docker",
        subtitle: "Containerization and orchestration.",
        icon: <Package size={28} />,
        progress: 0,
        progressText: "0% Completed (New)",
        content: [
          { name: "Lab Sessions", count: 4, icon: <FlaskConical size={16}/> },
          { name: "Mini Project", count: 1, icon: <Layout size={16}/> }
        ]
      }
    ]
  }
];

const Learning = () => {
  const location = useLocation();
  const cardRefs = useRef({});

  // Parse search params for transition logic
  const searchParams = new URLSearchParams(location.search);
  const filterParam = searchParams.get('filter');
  const shouldAnimate = searchParams.get('animate') === 'true';

  // Memoize filtered data
  const displayData = React.useMemo(() => {
    if (!filterParam) return roadmapData;
    
    const strictFiltered = [];
    roadmapData.forEach(section => {
      const matchingCards = section.cards.filter(
        card => card.title.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase() === filterParam
      );
      if (matchingCards.length > 0) {
        strictFiltered.push({ ...section, cards: matchingCards });
      }
    });
    return strictFiltered;
  }, [filterParam]);

  useEffect(() => {
    // We only scroll if we're not just filtering to one single item
    if (location.hash && !filterParam) {
      const targetId = location.hash.substring(1);
      const element = cardRefs.current[targetId];
      
      if (element) {
        // Scroll into view with some top offset
        const yCoordinate = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: yCoordinate, behavior: 'smooth' });
        
        // Add active-glow highlight class
        element.classList.add('active-card-glow');
        
        // Remove after 3 seconds
        const timer = setTimeout(() => {
          element.classList.remove('active-card-glow');
        }, 3000);
        
        return () => clearTimeout(timer);
      }
    }
  }, [location.hash, filterParam]);
  
  return (
    <div className={`learning-container ${shouldAnimate ? 'zoom-module-enter' : 'animate-fade-in'}`}>
      <div className="learning-header">
        <h1>Learning Hub: Your Full-Stack Roadmap</h1>
        <p>Curated resources across all skill levels to master your craft.</p>
        
        {filterParam && (
           <p style={{ marginTop: '0.5rem', color: 'var(--primary)', fontWeight: '500' }}>
             Showing targeted learning module for your search.
           </p>
        )}
      </div>

      <div className="roadmap-container">
        {displayData.map((section, sectionIndex) => (
          <div key={sectionIndex} className="roadmap-section">
            <div className="section-header">
              <h2 className="section-title" style={{ color: section.accentColor }}>
                {section.title}
              </h2>
            </div>
            
            <div className={`roadmap-grid grid-cols-${section.columns}`}>
              {section.cards.map((card, cardIndex) => {
                const cardId = card.title.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
                return (
                  <div 
                    key={cardIndex} 
                    id={cardId}
                    ref={(el) => (cardRefs.current[cardId] = el)}
                    className="roadmap-card"
                    style={{
                      '--glow': section.bgGlow,
                      '--accent': section.accentColor,
                    }}
                  >
                  <div className="card-top">
                    <div className="icon-wrapper" style={{ color: section.accentColor, backgroundColor: section.bgGlow }}>
                      {card.icon}
                    </div>
                    <div className="card-header-info">
                      <h3>{card.title}</h3>
                      <p>{card.subtitle}</p>
                    </div>
                  </div>

                  <div className="card-progress">
                    <span className="progress-text">{card.progressText}</span>
                    <div className="progress-bar-container">
                      <div 
                        className="progress-bar-fill" 
                        style={{ 
                          width: `${card.progress}%`, 
                          backgroundColor: section.accentColor,
                          boxShadow: `0 0 10px ${section.bgGlow}`
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="card-content-list">
                    {card.content.map((item, id) => (
                      <div key={id} className="content-item">
                        <span className="content-icon">{item.icon}</span>
                        <span className="content-name">{item.name}</span>
                        <span className="content-count">{item.count}</span>
                      </div>
                    ))}
                  </div>

                  <button className="start-btn" style={{ backgroundColor: section.bgGlow, color: section.accentColor }}>
                    <span>Start Module</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Learning;
