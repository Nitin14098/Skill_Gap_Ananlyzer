import React from 'react';
import { Award, Flame, Star, Trophy, Target, Zap } from 'lucide-react';
import './Gamification.css';

const badges = [
  { id: 1, name: 'First Steps', description: 'Completed your first learning module', icon: <Target size={24} />, achieved: true, color: 'var(--primary)' },
  { id: 2, name: '7 Day Streak', description: 'Learned for 7 consecutive days', icon: <Flame size={24} />, achieved: true, color: '#f59e0b' },
  { id: 3, name: 'Problem Solver', description: 'Solved 50 practice questions', icon: <Zap size={24} />, achieved: true, color: 'var(--secondary)' },
  { id: 4, name: 'Master Architect', description: 'Completed System Design path', icon: <Trophy size={24} />, achieved: false, color: '#6366f1' },
  { id: 5, name: 'Top 1%', description: 'Ranked in the top 1% of learners', icon: <Star size={24} />, achieved: false, color: '#8b5cf6' },
];

const Gamification = () => {
  return (
    <div className="gamification-container animate-fade-in">
      <div className="page-header">
        <h1>Achievements & Rewards</h1>
        <p>Turn your learning journey into a rewarding experience.</p>
      </div>

      <div className="gamification-top-grid">
        <div className="card points-card">
          <div className="points-header">
            <h3>Total Points</h3>
            <div className="rank-badge">Gold Rank</div>
          </div>
          <div className="points-value">
            <span className="points-number">2,450</span>
            <span className="points-label">XP</span>
          </div>
          <div className="points-progress">
            <p className="progress-label"><span>Next Rank: Platinum</span> <span>550 XP needed</span></p>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: '82%' }}></div>
            </div>
          </div>
        </div>

        <div className="card streak-card">
          <h3>Current Streak</h3>
          <div className="streak-display">
            <Flame size={48} color="var(--warning)" className="streak-icon" />
            <div className="streak-info">
              <span className="streak-number">7</span>
              <span className="streak-text">Days</span>
            </div>
          </div>
          <p className="streak-motivation">You're on fire! Keep it up tomorrow to earn the 8-day bonus.</p>
        </div>
      </div>

      <div className="badges-section">
        <h2>Your Badges</h2>
        <div className="badges-grid">
          {badges.map(badge => (
            <div key={badge.id} className={`card badge-card ${!badge.achieved ? 'locked' : 'hover-scale'}`}>
              <div className="badge-icon-wrap" style={{ 
                backgroundColor: badge.achieved ? `${badge.color}20` : 'var(--bg-color)', 
                color: badge.achieved ? badge.color : 'var(--text-muted)' 
              }}>
                {badge.icon}
              </div>
              <h4>{badge.name}</h4>
              <p>{badge.description}</p>
              {!badge.achieved && (
                <div className="lock-overlay">
                  <span className="lock-text">Locked</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gamification;
