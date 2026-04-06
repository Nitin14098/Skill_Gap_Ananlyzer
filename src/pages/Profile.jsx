import React from 'react';
import { Camera, Mail, Briefcase, MapPin, Edit2 } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile-container animate-fade-in">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your personal details and set your career goals.</p>
      </div>

      <div className="profile-layout">
        
        {/* User Card */}
        <div className="card user-profile-card">
          <div className="profile-cover"></div>
          <div className="profile-avatar-wrapper">
            <img src="https://ui-avatars.com/api/?name=Student+User&background=eff6ff&color=1d4ed8&size=120" alt="Avatar" className="profile-avatar" />
            <button className="avatar-edit-btn">
              <Camera size={16} />
            </button>
          </div>
          
          <div className="profile-info-main">
            <h2>Alex M.</h2>
            <p className="role-text">Computer Science Student</p>
            
            <div className="profile-meta">
              <div className="meta-item">
                <Mail size={16} /> alex.m@university.edu
              </div>
              <div className="meta-item">
                <MapPin size={16} /> San Francisco, CA
              </div>
            </div>
            
            <button className="btn btn-primary btn-full" style={{ marginTop: '1.5rem' }}>
              Edit Profile
            </button>
          </div>
        </div>

        {/* Details & Goal Section */}
        <div className="profile-details">
          
          <div className="card goal-card">
            <div className="card-header">
              <h3>Career Goal Settings</h3>
              <button className="icon-btn"><Edit2 size={18} /></button>
            </div>
            <div className="goal-content">
              <div className="goal-icon-large">
                <Briefcase size={32} color="white" />
              </div>
              <div className="goal-text">
                <h4>Frontend Developer</h4>
                <p>Target Salary: $90k - $120k</p>
                <p>Expected Graduation: May 2027</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Current Skills</h3>
              <button className="btn btn-outline btn-sm">Manage</button>
            </div>
            <div className="skills-tags-large">
              <span className="tag">React</span>
              <span className="tag">JavaScript</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">Git</span>
              <span className="tag">Figma</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
