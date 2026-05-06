import React, { useState, useEffect } from 'react';
import { Award, Flame, Star, Trophy, Target, Zap } from 'lucide-react';
import './Gamification.css';

const BADGE_ICONS = {
  'First Steps': <Target size={24} />,
  '7 Day Streak': <Flame size={24} />,
  'Problem Solver': <Zap size={24} />,
  'Master Architect': <Trophy size={24} />,
  'Top 1%': <Star size={24} />
};

const Gamification = () => {
  const [data, setData] = useState({
    xp: 0,
    streak: 0,
    rank: 'Novice',
    badges: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGamification = async () => {
      try {
        const userId = localStorage.getItem('userId');
        const res = await fetch('http://localhost:5000/gamification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId })
        });
        const result = await res.json();
        if (result.success) {
          setData(result);
        }
      } catch (e) {
        console.error("Failed to fetch gamification data", e);
      } finally {
        setLoading(false);
      }
    };
    fetchGamification();
  }, []);

  const allBadges = [
    { name: 'First Steps', description: 'Completed your first learning module', color: 'var(--primary)', bgColor: 'var(--primary-light)' },
    { name: '7 Day Streak', description: 'Learned for 7 consecutive days', color: 'var(--warning)', bgColor: 'var(--warning-light)' },
    { name: 'Problem Solver', description: 'Solved 50 practice questions', color: 'var(--secondary)', bgColor: 'var(--secondary-light)' },
    { name: 'Master Architect', description: 'Completed System Design path', color: '#6366f1', bgColor: '#3b2f63' },
    { name: 'Top 1%', description: 'Ranked in the top 1% of learners', color: '#8b5cf6', bgColor: '#4c1e72' },
  ];

  if (loading) return <div className="gamification-container" style={{padding: '3rem', textAlign: 'center'}}>Loading achievements...</div>;

  const xpProgress = (data.xp % 1000) / 10; // Simple progress bar logic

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
            <div className="rank-badge">{data.rank} Rank</div>
          </div>
          <div className="points-value">
            <span className="points-number">{data.xp.toLocaleString()}</span>
            <span className="points-label">XP</span>
          </div>
          <div className="points-progress">
            <p className="progress-label"><span>Progress to Next Rank</span> <span>{1000 - (data.xp % 1000)} XP needed</span></p>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${xpProgress}%` }}></div>
            </div>
          </div>
        </div>

        <div className="card streak-card">
          <h3>Current Streak</h3>
          <div className="streak-display">
            <Flame size={48} color="var(--warning)" className="streak-icon" />
            <div className="streak-info">
              <span className="streak-number">{data.streak}</span>
              <span className="streak-text">Days</span>
            </div>
          </div>
          <p className="streak-motivation">
            {data.streak > 0 
              ? "You're on fire! Keep it up tomorrow to maintain your momentum."
              : "Start your learning journey today to begin your streak!"}
          </p>
        </div>
      </div>

      <div className="badges-section">
        <h2>Your Badges</h2>
        <div className="badges-grid">
          {allBadges.map(badge => {
            const isAchieved = data.badges.some(b => b.name === badge.name && b.achieved);
            return (
              <div key={badge.name} className={`card badge-card ${!isAchieved ? 'locked' : 'hover-scale'}`}>
                <div className="badge-icon-wrap" style={{ 
                  backgroundColor: isAchieved ? badge.bgColor : 'var(--bg-color)', 
                  color: isAchieved ? badge.color : 'var(--text-muted)' 
                }}>
                  {BADGE_ICONS[badge.name]}
                </div>
                <h4>{badge.name}</h4>
                <p>{badge.description}</p>
                {!isAchieved && (
                  <div className="lock-overlay">
                    <span className="lock-text">Locked</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Gamification;
