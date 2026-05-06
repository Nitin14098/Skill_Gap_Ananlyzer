import React, { useState, useEffect } from 'react';
import { Target, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import './SkillAnalysis.css';

const getStatusIcon = (status) => {
  switch(status) {
    case 'match': return <CheckCircle2 color="var(--secondary)" size={18} />;
    case 'weak': return <AlertCircle color="#b45309" size={18} />;
    case 'missing': return <XCircle color="var(--danger)" size={18} />;
    default: return null;
  }
};

const SkillAnalysis = () => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const userId = localStorage.getItem('userId');
        const savedProfile = localStorage.getItem('userProfile');
        const localProfile = savedProfile ? JSON.parse(savedProfile) : null;
        
        const payload = userId ? { userId } : { 
          careerPath: localProfile?.careerPath || 'Frontend Developer', 
          skills: localProfile?.skills || [] 
        };

        const res = await fetch('http://localhost:5000/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
          setAnalysis(data);
        }
      } catch (e) {
        console.error("Failed to fetch analysis", e);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, []);

  if (loading) return <div className="analysis-container" style={{padding: '3rem', textAlign: 'center'}}>Analyzing your skills...</div>;

  const skillsData = [
    ...(analysis?.matched || []).map(s => ({ name: s, category: 'Core', status: 'match' })),
    ...(analysis?.missing || []).map(s => ({ name: s, category: 'Core', status: 'missing' }))
  ];

  return (
    <div className="analysis-container animate-fade-in">
      <div className="page-header">
        <h1>Skill Gap Analysis</h1>
        <p>Compare your current skills against the {analysis?.targetRole || 'target'} requirements.</p>
      </div>

      <div className="card table-card">
        <div className="table-header-actions">
          <div className="legend">
            <span className="legend-item"><CheckCircle2 color="var(--secondary)" size={16} /> Proficient</span>
            <span className="legend-item"><XCircle color="var(--danger)" size={16} /> Missing</span>
          </div>
          <div className="readiness-summary">
            Readiness Score: <span className="score-badge">{analysis?.score}%</span>
          </div>
        </div>

        <div className="table-responsive">
          <table className="skills-table">
            <thead>
              <tr>
                <th>Skill Name</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {skillsData.map((skill, index) => (
                <tr key={index} className={`status-${skill.status}`}>
                  <td className="font-medium">{skill.name}</td>
                  <td><span className="badge badge-gray">{skill.category}</span></td>
                  <td>
                    <div className="status-cell">
                      {getStatusIcon(skill.status)}
                      <span className={`status-text color-${skill.status}`}>
                        {skill.status === 'match' ? 'Matched' : 'Missing'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SkillAnalysis;
