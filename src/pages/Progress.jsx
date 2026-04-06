import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Target, TrendingUp, BookOpen, Award } from 'lucide-react';
import './Progress.css';

const performanceData = [
  { name: 'Week 1', progress: 20 },
  { name: 'Week 2', progress: 35 },
  { name: 'Week 3', progress: 45 },
  { name: 'Week 4', progress: 55 },
  { name: 'Week 5', progress: 70 },
];

const skillComparisonData = [
  { name: 'Frontend', completed: 8, remaining: 2 },
  { name: 'Backend', completed: 2, remaining: 5 },
  { name: 'CS Core', completed: 3, remaining: 7 },
  { name: 'Tools', completed: 4, remaining: 1 },
];

const Progress = () => {
  return (
    <div className="progress-page-container animate-fade-in">
      <div className="page-header">
        <h1>My Progress</h1>
        <p>Track your skill development and learning milestones over time.</p>
      </div>

      <div className="stats-cards-grid">
        <div className="card stat-card hover-scale">
          <div className="stat-icon-wrapper bg-blue">
            <Target size={24} color="var(--primary)" />
          </div>
          <div className="stat-content">
            <h3>70%</h3>
            <p>Job Readiness</p>
          </div>
        </div>
        <div className="card stat-card hover-scale">
          <div className="stat-icon-wrapper bg-green">
            <TrendingUp size={24} color="var(--secondary)" />
          </div>
          <div className="stat-content">
            <h3>+15%</h3>
            <p>Growth This Month</p>
          </div>
        </div>
        <div className="card stat-card hover-scale">
          <div className="stat-icon-wrapper bg-yellow">
            <BookOpen size={24} color="#b45309" />
          </div>
          <div className="stat-content">
            <h3>17</h3>
            <p>Skills Mastered</p>
          </div>
        </div>
        <div className="card stat-card hover-scale">
          <div className="stat-icon-wrapper bg-red">
            <Award size={24} color="var(--danger)" />
          </div>
          <div className="stat-content">
            <h3>5</h3>
            <p>Certificates Earned</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3>Overall Readiness Growth</h3>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <Tooltip />
                <Area type="monotone" dataKey="progress" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorProgress)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <h3>Skills Completed vs Remaining</h3>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillComparisonData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                <Tooltip cursor={{fill: 'var(--bg-color)'}}/>
                <Bar dataKey="completed" stackId="a" fill="var(--secondary)" radius={[0, 0, 4, 4]} />
                <Bar dataKey="remaining" stackId="a" fill="var(--border)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
