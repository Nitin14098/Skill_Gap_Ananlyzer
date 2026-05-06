import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, ChevronRight } from 'lucide-react';
import ThemeToggle from '../components/Layout/ThemeToggle';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="logo-icon-wrap">
          <Target size={24} color="var(--primary)" />
          <span className="logo-text">SkillGap</span>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <button className="btn-text" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in">
            Know Your <br />
            Skill Gap.<br />
            <span className="text-gradient">Become Job Ready.</span>
          </h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
            The AI-powered platform to identify missing skills, build a personalized curriculum, and launch your career.
          </p>
          <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <button className="btn-get-started" onClick={() => navigate('/onboarding')}>
              Get Started <ChevronRight size={18} />
            </button>
          </div>
        </div>
        
        <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="mockup-container">
            <img src="/hero-mockup.png" alt="Skill Gap Dashboard Mockup" className="hero-mockup-img" />
          </div>
          <div className="glow-orb"></div>
        </div>
      </main>
    </div>
  );
};

export default Home;
