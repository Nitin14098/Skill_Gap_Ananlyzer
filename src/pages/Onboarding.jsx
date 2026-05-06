import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Target, Briefcase, Code, BarChart, CheckCircle2 } from 'lucide-react';
import './Onboarding.css';

const GOAL_OPTIONS = [
  { id: 'job', title: 'Get a Job', icon: <Briefcase size={24} /> },
  { id: 'switch', title: 'Switch Career', icon: <Target size={24} /> },
  { id: 'learn', title: 'Learn New Skills', icon: <Code size={24} /> },
  { id: 'improve', title: 'Improve Current Skills', icon: <BarChart size={24} /> }
];

const CAREER_OPTIONS = [
  'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Data Scientist', 'AI/ML Engineer', 'Mobile App Developer'
];

const SKILL_CHIPS = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'Docker', 'AWS', 'Git'
];

const LEVEL_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    goal: '',
    careerPath: '',
    skills: [],
    experienceLevel: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleGoalSelect = (goalId) => {
    setFormData(prev => ({ ...prev, goal: goalId }));
  };

  const handleCareerSelect = (career) => {
    setFormData(prev => ({ ...prev, careerPath: career }));
  };

  const toggleSkill = (skill) => {
    setFormData(prev => {
      if (prev.skills.includes(skill)) {
        return { ...prev, skills: prev.skills.filter(s => s !== skill) };
      }
      return { ...prev, skills: [...prev.skills, skill] };
    });
  };

  const handleLevelSelect = (level) => {
    setFormData(prev => ({ ...prev, experienceLevel: level }));
  };

  const handleSubmit = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (userId) {
        await fetch('http://localhost:5000/add-skills', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, userId })
        });
      }
      
      // Keep local version of profile active for instant render just in case API lags
      localStorage.setItem('userProfile', JSON.stringify(formData));
      navigate('/app/dashboard');
    } catch (e) {
      console.error(e);
      navigate('/app/dashboard');
    }
  };

  const canProceed = () => {
    if (step === 1) return formData.goal !== '';
    if (step === 2) return formData.careerPath !== '';
    if (step === 3) return formData.skills.length > 0;
    if (step === 4) return formData.experienceLevel !== '';
    return true;
  };

  return (
    <div className="onboarding-layout">
      <div className="onboarding-header">
        <div className="logo-icon-wrap" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
          <Target size={24} color="var(--primary)" />
          <span className="logo-text">SkillGap</span>
        </div>
        
        <div className="step-indicator">
          Step {step} of 5
        </div>
      </div>

      <div className="onboarding-main">
        <div className="onboarding-card animate-fade-in" key={step}>
          
          {step === 1 && (
            <div className="step-content">
              <h2>What is your primary goal?</h2>
              <p className="subtitle">This helps us tailor your learning path.</p>
              
              <div className="goals-grid">
                {GOAL_OPTIONS.map(goal => (
                  <div 
                    key={goal.id} 
                    className={`selectable-card ${formData.goal === goal.id ? 'selected' : ''}`}
                    onClick={() => handleGoalSelect(goal.id)}
                  >
                    <div className="selectable-icon">{goal.icon}</div>
                    <span className="selectable-title">{goal.title}</span>
                    {formData.goal === goal.id && (
                      <div className="check-indicator"><CheckCircle2 size={18} color="white" /></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <h2>What do you want to become?</h2>
              <p className="subtitle">Select your target career path.</p>
              
              <div className="career-list">
                {CAREER_OPTIONS.map(career => (
                  <div 
                    key={career}
                    className={`list-item ${formData.careerPath === career ? 'selected' : ''}`}
                    onClick={() => handleCareerSelect(career)}
                  >
                    <span>{career}</span>
                    {formData.careerPath === career && <CheckCircle2 size={20} color="var(--primary)" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content">
              <h2>What skills do you already know?</h2>
              <p className="subtitle">Select all that apply.</p>
              
              <div className="chips-container">
                {SKILL_CHIPS.map(skill => (
                  <div 
                    key={skill}
                    className={`chip ${formData.skills.includes(skill) ? 'selected' : ''}`}
                    onClick={() => toggleSkill(skill)}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="step-content">
              <h2>What is your experience level?</h2>
              <p className="subtitle">Be honest, this helps us recommend appropriately.</p>
              
              <div className="level-options">
                {LEVEL_OPTIONS.map(lvl => (
                  <div 
                    key={lvl}
                    className={`level-card ${formData.experienceLevel === lvl ? 'selected' : ''}`}
                    onClick={() => handleLevelSelect(lvl)}
                  >
                    <h3>{lvl}</h3>
                    {formData.experienceLevel === lvl && <CheckCircle2 size={24} color="var(--primary)" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="step-content">
              <h2>Review your profile</h2>
              <p className="subtitle">Here is a summary of what you shared.</p>
              
              <div className="summary-box">
                <div className="summary-section">
                  <span className="summary-label">Goal</span>
                  <p className="summary-value">{GOAL_OPTIONS.find(g => g.id === formData.goal)?.title}</p>
                </div>
                <div className="summary-section">
                  <span className="summary-label">Target Role</span>
                  <p className="summary-value">{formData.careerPath}</p>
                </div>
                <div className="summary-section">
                  <span className="summary-label">Experience</span>
                  <p className="summary-value">{formData.experienceLevel}</p>
                </div>
                <div className="summary-section">
                  <span className="summary-label">Current Skills</span>
                  <div className="summary-chips">
                    {formData.skills.map(s => <span key={s} className="mini-chip">{s}</span>)}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        <div className="onboarding-footer">
          <div className="progress-track">
            <div className="progress-fill" style={{width: `${(step / 5) * 100}%`}}></div>
          </div>
          
          <div className="nav-buttons">
            <button 
              className="btn btn-outline" 
              onClick={prevStep} 
              style={{visibility: step > 1 ? 'visible' : 'hidden'}}
            >
              <ChevronLeft size={18} /> Back
            </button>
            
            {step < 5 ? (
              <button 
                className="btn btn-primary" 
                onClick={nextStep}
                disabled={!canProceed()}
              >
                Continue <ChevronRight size={18} />
              </button>
            ) : (
              <button 
                className="btn btn-primary" 
                onClick={handleSubmit}
              >
                Create My Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
