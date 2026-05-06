import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, CheckCircle2, XCircle, Briefcase, Zap, Calendar, BookOpen, PlayCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const COLORS = ['var(--secondary)', 'var(--border)'];

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  
  const [knownSkills, setKnownSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [readiness, setReadiness] = useState(0);
  const [recommendations, setRecommendations] = useState([]);
  const [studyPlan, setStudyPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const saved = localStorage.getItem('userProfile');
        let localProfile = saved ? JSON.parse(saved) : null;
        setProfile(localProfile);
        
        const userId = localStorage.getItem('userId');
        const payload = userId ? { userId } : { 
          careerPath: localProfile?.careerPath, 
          skills: localProfile?.skills 
        };

        // 1. Analyze Core
        const analyzeRes = await fetch('http://localhost:5000/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const analyzeData = await analyzeRes.json();
        
        if (analyzeData.success) {
          setKnownSkills(analyzeData.matched || []);
          setMissingSkills(analyzeData.missing || []);
          setReadiness(analyzeData.score || 0);
          
          if (!localProfile) setProfile({ careerPath: analyzeData.targetRole });
        }

        // 2. Recommendations
        const recRes = await fetch('http://localhost:5000/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const recData = await recRes.json();
        if (recData.success) setRecommendations(recData.recommendations || []);

        // 3. Weekly Study Plan
        const planRes = await fetch('http://localhost:5000/study-plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const planData = await planRes.json();
        if (planData.success) setStudyPlan(planData.plan);

      } catch (e) {
        console.error("Failed fetching dashboard APIs", e);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const handleSkillClick = (skill) => {
    navigate(`/app/learning?filter=${skill.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}&animate=true`);
  };

  const chartData = [
    { name: 'Job Ready', value: readiness },
    { name: 'Gap', value: 100 - readiness }
  ];

  if (loading) return <div className="dashboard-container" style={{padding: '3rem', textAlign: 'center'}}>Loading API intelligence...</div>;

  return (
    <div className="dashboard-container animate-fade-in">
      
      <div className="welcome-banner">
        <div className="banner-content">
          <h1>Welcome back{localStorage.getItem('userName') ? `, ${localStorage.getItem('userName')}!` : '!'} 👋</h1>
          <p>
            {profile?.goal 
              ? `You're making great progress towards your goal: ${profile.goal === 'job' ? 'Getting a Job' : 'Learning New Skills'}.`
              : "Let's review your updated readiness scope."}
          </p>
        </div>
        <div className="career-goal-pill">
          <Briefcase size={20} color="var(--primary)" />
          <span>Target: <strong>{profile?.careerPath || 'Frontend Developer'}</strong></span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Progress Chart Card */}
        <div className="card progress-card">
          <div className="card-header">
            <h3>Progress Tracker</h3>
            <span className="badge badge-green">Synced via API</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={10}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center-label">
              <span className="percent-text">{readiness}%</span>
              <span className="percent-subtext">Ready</span>
            </div>
          </div>
          <div className="progress-stats">
            <div className="stat-item">
              <Target size={16} color="var(--warning)" />
              <span>{missingSkills.length} skills missing for {profile?.careerPath || 'role'}</span>
            </div>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="skills-section">
          
          <div className="card skill-card hover-scale">
            <div className="card-header">
              <div className="skill-title">
                <CheckCircle2 color="var(--secondary)" />
                <h3>Matched Skills</h3>
              </div>
              <span className="count">{knownSkills.length}</span>
            </div>
            <div className="skill-tags" style={{ minHeight: '60px' }}>
              {knownSkills.length > 0 ? knownSkills.map(skill => (
                <span key={skill} className="tag tag-green clickable-tag" onClick={() => handleSkillClick(skill)}>
                  {skill}
                </span>
              )) : <span className="text-muted" style={{fontSize:'0.85rem'}}>No matched skills yet.</span>}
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
            <div className="skill-tags" style={{ minHeight: '60px' }}>
              {missingSkills.length > 0 ? missingSkills.map(skill => (
                <span key={skill} className="tag tag-red clickable-tag" onClick={() => handleSkillClick(skill)}>
                  {skill}
                </span>
              )) : <span className="text-muted" style={{fontSize:'0.85rem'}}>You've mastered everything!</span>}
            </div>
          </div>

        </div>
      </div>

      {/* New API Driven Content (Recommendations & Study Plan) */}
      <div className="bottom-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
        
        {/* Study Plan */}
        <div className="card">
           <div className="card-header" style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.6rem'}}>
                <Calendar color="var(--primary)" size={20} />
                <h3 style={{margin: 0, fontSize: '1.1rem'}}>Study Plan Generator</h3>
              </div>
              <span className="badge" style={{background: 'var(--primary-light)', color: 'var(--primary)'}}>
                Focus: {studyPlan?.focus_skill || '...'}
              </span>
           </div>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {studyPlan?.weeks.map(week => (
                <div key={week.week} style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                   <div style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold' }}>{week.week}</div>
                   <div style={{ fontWeight: '500', color: 'var(--text-dark)', lineHeight: '1.4' }}>{week.action}</div>
                </div>
             ))}
             {!studyPlan && <p className="text-muted">Loading study plan API...</p>}
           </div>
        </div>

        {/* Recommendations */}
        <div className="card">
           <div className="card-header" style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{display: 'flex', alignItems: 'center', gap: '0.6rem'}}>
                <BookOpen color="var(--secondary)" size={20} />
                <h3 style={{margin: 0, fontSize: '1.1rem'}}>Learning Recommendations</h3>
              </div>
           </div>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {recommendations?.slice(0, 3).map((rec, id) => (
                <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-color)', padding: '1rem 1.25rem', borderRadius: '10px', border: '1px solid var(--border)' }}>
                   <div style={{display: 'flex', flexDirection: 'column', gap: '0.35rem'}}>
                     <h4 style={{margin: 0, fontWeight: '700', color: 'var(--text-dark)', fontSize: '1.05rem'}}>{rec.skill}</h4>
                     <span style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>{rec.notes_link}</span>
                   </div>
                   <div style={{display: 'flex', gap: '0.5rem'}}>
                      <a href={rec.video_link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', background: 'var(--secondary-light)', padding: '0.5rem 0.85rem', borderRadius: '999px', transition: 'all 0.2s' }}>
                        <PlayCircle size={16}/> Video
                      </a>
                   </div>
                </div>
             ))}
             {recommendations.length > 3 && (
               <div style={{textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: '500'}}>+ {recommendations.length - 3} more recommendations</div>
             )}
             {recommendations.length === 0 && (
               <div style={{textAlign: 'center', color: 'var(--text-muted)', padding: '2rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border)'}}>No recommendations currently needed.</div>
             )}
           </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
