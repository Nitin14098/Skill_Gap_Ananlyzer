import React from 'react';
import { PlayCircle, FileText, Code2, Rocket, ArrowRight, BookOpen } from 'lucide-react';
import './Learning.css';

const learningModules = [
  {
    title: 'Data Structures',
    description: 'Master arrays, linked lists, trees, and graphs to ace your interviews.',
    color: 'var(--primary)',
    bgLight: 'var(--primary-light)',
    progress: 15,
    modules: [
      { name: 'Video Lectures', icon: <PlayCircle size={18} />, count: 12 },
      { name: 'Study Notes', icon: <FileText size={18} />, count: 8 },
      { name: 'Practice Questions', icon: <Code2 size={18} />, count: 45 },
      { name: 'Mini Projects', icon: <Rocket size={18} />, count: 2 },
    ]
  },
  {
    title: 'System Design',
    description: 'Learn scalable architecture, load balancing, and database sharding.',
    color: 'var(--danger)',
    bgLight: 'var(--danger-light)',
    progress: 0,
    modules: [
      { name: 'Video Lectures', icon: <PlayCircle size={18} />, count: 8 },
      { name: 'Case Studies', icon: <FileText size={18} />, count: 4 },
      { name: 'Architecture Tasks', icon: <Code2 size={18} />, count: 10 },
      { name: 'Capstone Project', icon: <Rocket size={18} />, count: 1 },
    ]
  },
  {
    title: 'Node.js Basics',
    description: 'Understand the event loop, async programming, and Express routing.',
    color: '#b45309',
    bgLight: 'var(--warning-light)',
    progress: 40,
    modules: [
      { name: 'Video Lectures', icon: <PlayCircle size={18} />, count: 5 },
      { name: 'Cheat Sheets', icon: <FileText size={18} />, count: 3 },
      { name: 'API Exercises', icon: <Code2 size={18} />, count: 20 },
      { name: 'Microservice App', icon: <Rocket size={18} />, count: 1 },
    ]
  }
];

const Learning = () => {
  return (
    <div className="learning-container animate-fade-in">
      <div className="page-header">
        <h1>Learning Hub</h1>
        <p>Curated resources to close your skill gaps based on your target role.</p>
      </div>

      <div className="learning-grid">
        {learningModules.map((module, index) => (
          <div key={index} className="card learning-card hover-scale" style={{ borderTop: `4px solid ${module.color}` }}>
            <div className="learning-card-header">
              <div className="icon-wrapper" style={{ backgroundColor: module.bgLight, color: module.color }}>
                <BookOpen size={24} />
              </div>
              <div className="learning-title">
                <h2>{module.title}</h2>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${module.progress}%`, backgroundColor: module.color }}></div>
                </div>
                <span className="progress-text">{module.progress}% Completed</span>
              </div>
            </div>

            <p className="learning-description">{module.description}</p>

            <div className="learning-modules-list">
              {module.modules.map((item, id) => (
                <div key={id} className="module-item">
                  <span className="module-icon" style={{ color: module.color }}>{item.icon}</span>
                  <span className="module-name">{item.name}</span>
                  <span className="module-count">{item.count} items</span>
                </div>
              ))}
            </div>

            <div className="card-footer">
              <button className="btn btn-full" style={{ backgroundColor: module.color, color: 'white' }}>
                Start Learning <ArrowRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Learning;
