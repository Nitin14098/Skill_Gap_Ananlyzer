import React from 'react';
import { Target, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import './SkillAnalysis.css';

const skillsData = [
  { name: 'React', category: 'Frontend', userLevel: 'Advanced', requiredLevel: 'Advanced', status: 'match' },
  { name: 'JavaScript', category: 'Language', userLevel: 'Intermediate', requiredLevel: 'Advanced', status: 'weak' },
  { name: 'HTML/CSS', category: 'Frontend', userLevel: 'Advanced', requiredLevel: 'Intermediate', status: 'match' },
  { name: 'Data Structures', category: 'CS Fundamentals', userLevel: 'Beginner', requiredLevel: 'Intermediate', status: 'missing' },
  { name: 'System Design', category: 'Architecture', userLevel: 'None', requiredLevel: 'Beginner', status: 'missing' },
  { name: 'Git', category: 'Tools', userLevel: 'Intermediate', requiredLevel: 'Intermediate', status: 'match' },
  { name: 'Node.js', category: 'Backend', userLevel: 'Beginner', requiredLevel: 'Intermediate', status: 'weak' }
];

const getStatusIcon = (status) => {
  switch(status) {
    case 'match': return <CheckCircle2 color="var(--secondary)" size={18} />;
    case 'weak': return <AlertCircle color="#b45309" size={18} />;
    case 'missing': return <XCircle color="var(--danger)" size={18} />;
    default: return null;
  }
};

const SkillAnalysis = () => {
  return (
    <div className="analysis-container animate-fade-in">
      <div className="page-header">
        <h1>Skill Gap Analysis</h1>
        <p>Compare your current skills against the Frontend Developer requirements.</p>
      </div>

      <div className="card table-card">
        <div className="table-header-actions">
          <div className="legend">
            <span className="legend-item"><CheckCircle2 color="var(--secondary)" size={16} /> Proficient</span>
            <span className="legend-item"><AlertCircle color="#b45309" size={16} /> Needs Work</span>
            <span className="legend-item"><XCircle color="var(--danger)" size={16} /> Missing</span>
          </div>
        </div>

        <div className="table-responsive">
          <table className="skills-table">
            <thead>
              <tr>
                <th>Skill Name</th>
                <th>Category</th>
                <th>Your Level</th>
                <th>Required Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {skillsData.map((skill, index) => (
                <tr key={index} className={`status-${skill.status}`}>
                  <td className="font-medium">{skill.name}</td>
                  <td><span className="badge badge-gray">{skill.category}</span></td>
                  <td>{skill.userLevel}</td>
                  <td>{skill.requiredLevel}</td>
                  <td>
                    <div className="status-cell">
                      {getStatusIcon(skill.status)}
                      <span className={`status-text color-${skill.status}`}>
                        {skill.status === 'match' ? 'Matched' : skill.status === 'weak' ? 'Needs Work' : 'Missing'}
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
