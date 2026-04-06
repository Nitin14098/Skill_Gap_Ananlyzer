import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Brain, TrendingUp, ChevronRight } from 'lucide-react';
import ThemeToggle from '../components/Layout/ThemeToggle';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <nav className="home-nav">
        <div className="logo-icon-wrap">
          <Target size={28} color="white" />
          <span className="logo-text">SkillGap Analyzer</span>
        </div>
        <div className="nav-actions" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <ThemeToggle className="theme-toggle-home" />
          <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Sign Up</button>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <div className="badge-pill animate-fade-in">AI-Powered Career Guidance</div>
          <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Know Your Skill Gap.<br />
            <span className="text-gradient">Become Job Ready.</span>
          </h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Analyze your current skills against industry requirements, get a personalized learning plan, and track your progress to landing your dream job.
          </p>
          <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <button className="btn btn-primary btn-large" onClick={() => navigate('/login')}>
              Get Started <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="features-grid animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="feature-card card hover-scale">
            <div className="feature-icon bg-blue">
              <Brain size={24} color="var(--primary)" />
            </div>
            <h3>AI Analysis</h3>
            <p>Smart algorithms identify missing skills based on your target role.</p>
            <button className="btn btn-apply" style={{ marginTop: '1.25rem', width: '100%' }} onClick={() => navigate('/login')}>Apply</button>
          </div>
          
          <div className="feature-card card hover-scale">
            <div className="feature-icon bg-green">
              <Target size={24} color="var(--secondary)" />
            </div>
            <h3>Learning Plan</h3>
            <p>Get a personalized curriculum with curated resources and projects.</p>
            <button className="btn btn-apply" style={{ marginTop: '1.25rem', width: '100%' }} onClick={() => navigate('/login')}>Apply</button>
          </div>

          <div className="feature-card card hover-scale">
            <div className="feature-icon bg-yellow">
              <TrendingUp size={24} color="var(--warning)" />
            </div>
            <h3>Progress Tracking</h3>
            <p>Visualize your journey and stay motivated with daily streaks and badges.</p>
            <button className="btn btn-apply" style={{ marginTop: '1.25rem', width: '100%' }} onClick={() => navigate('/login')}>Apply</button>
          </div>
        </div>
      </main>
      
      {/* Decorative background elements */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
  );
};

export default Home;
