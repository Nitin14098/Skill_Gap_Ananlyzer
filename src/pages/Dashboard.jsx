import React from 'react';
import { Target, CheckCircle2, XCircle, AlertCircle, Briefcase, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const data = [
  { name: 'Job Ready', value: 70 },
  { name: 'Gap', value: 30 }
];
const COLORS = ['var(--secondary)', 'var(--border)'];

const knownSkills = ['React', 'JavaScript', 'HTML/CSS', 'Git'];
const missingSkills = ['Data Structures', 'System Design', 'Docker'];
const weakSkills = ['Node.js', 'TypeScript', 'SQL'];

const Dashboard = () => {
  return (
    <div className="dashboard-container animate-fade-in">
      
      <div className="welcome-banner">
        <div className="banner-content">
          <h1>Welcome back, Alex! 👋</h1>
          <p>You're making great progress towards your Software Engineer goal.</p>
        </div>
        <div className="career-goal-pill">
          <Briefcase size={20} color="var(--primary)" />
          <span>Target: <strong>Frontend Developer</strong></span>
        </div>
      </div>

      <div className="dashboard-grid">
        
        {/* Progress Chart Card */}
        <div className="card progress-card">
          <div className="card-header">
            <h3>Job Readiness</h3>
            <span className="badge badge-green">On Track</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={10}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center-label">
              <span className="percent-text">70%</span>
              <span className="percent-subtext">Ready</span>
            </div>
          </div>
          <div className="progress-stats">
            <div className="stat-item">
              <Zap size={16} color="var(--warning)" />
              <span>3 Skills leveled up this week</span>
            </div>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="skills-section">
          
          <div className="card skill-card hover-scale">
            <div className="card-header">
              <div className="skill-title">
                <CheckCircle2 color="var(--secondary)" />
                <h3>Known Skills</h3>
              </div>
              <span className="count">{knownSkills.length}</span>
            </div>
            <div className="skill-tags">
              {knownSkills.map(skill => (
                <span key={skill} className="tag tag-green">{skill}</span>
              ))}
            </div>
          </div>

          <div className="card skill-card hover-scale">
            <div className="card-header">
              <div className="skill-title">
                <AlertCircle color="#b45309" />
                <h3>Weak Skills</h3>
              </div>
              <span className="count">{weakSkills.length}</span>
            </div>
            <div className="skill-tags">
              {weakSkills.map(skill => (
                <span key={skill} className="tag tag-yellow">{skill}</span>
              ))}
            </div>
          </div>

          <div className="card skill-card hover-scale">
            <div className="card-header">
              <div className="skill-title">
                <XCircle color="var(--danger)" />
                <h3>Missing Skills</h3>
              </div>
              <span className="count">{missingSkills.length}</span>
            </div>
            <div className="skill-tags">
              {missingSkills.map(skill => (
                <span key={skill} className="tag tag-red">{skill}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
