import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, Circle, ArrowRight } from 'lucide-react';
import './StudyPlanner.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const initialTasks = [
  { id: 1, title: 'Revise React Hooks', time: '10:00 AM', duration: '1h', completed: true },
  { id: 2, title: 'Complete Data Structures Quiz', time: '02:00 PM', duration: '30m', completed: false },
  { id: 3, title: 'Watch System Design Intro', time: '04:00 PM', duration: '1.5h', completed: false },
  { id: 4, title: 'Practice 2 LeetCode problems', time: '08:00 PM', duration: '2h', completed: false },
];

const StudyPlanner = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="planner-container animate-fade-in">
      <div className="page-header">
        <h1>Study Planner</h1>
        <p>Organize your learning schedule to hit your Job Ready goal.</p>
      </div>

      <div className="planner-grid">
        
        {/* Weekly Roadmap */}
        <div className="card roadmap-card">
          <div className="card-header">
            <h3>Weekly Roadmap</h3>
            <button className="btn btn-outline btn-sm">This Week</button>
          </div>
          
          <div className="calendar-strip">
            {days.map((day, idx) => (
              <div key={day} className={`calendar-day ${idx === 2 ? 'active' : ''}`}>
                <span className="day-name">{day}</span>
                <span className="day-number">{12 + idx}</span>
                {idx === 2 && <div className="active-dot"></div>}
              </div>
            ))}
          </div>

          <div className="roadmap-path">
            <div className="path-node completed">
              <div className="node-marker"></div>
              <div className="node-content">
                <h4>Finish JavaScript Basics</h4>
                <p>Completed 2 days ago</p>
              </div>
            </div>
            <div className="path-node active">
              <div className="node-marker"></div>
              <div className="node-content">
                <h4>Master React Ecosystem</h4>
                <p>In Progress (Expected finish: Friday)</p>
              </div>
            </div>
            <div className="path-node upcoming">
              <div className="node-marker"></div>
              <div className="node-content">
                <h4>Intro to Data Structures</h4>
                <p>Starts next Monday</p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Tasks */}
        <div className="card tasks-card">
          <div className="card-header">
            <h3>Today's Tasks</h3>
            <span className="tasks-count">{tasks.filter(t => t.completed).length}/{tasks.length}</span>
          </div>

          <div className="tasks-list">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`task-item ${task.completed ? 'completed' : ''} hover-scale`}
                onClick={() => toggleTask(task.id)}
              >
                <div className="task-checkbox">
                  {task.completed ? <CheckCircle color="var(--secondary)" /> : <Circle color="var(--text-muted)" />}
                </div>
                <div className="task-details">
                  <h4 className={task.completed ? 'strike-through' : ''}>{task.title}</h4>
                  <div className="task-meta">
                    <span className="meta-time"><Clock size={14} /> {task.time}</span>
                    <span className="meta-duration">{task.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-primary btn-full" style={{ marginTop: '1.5rem' }}>
            Add New Task
          </button>
        </div>

      </div>
    </div>
  );
};

export default StudyPlanner;
