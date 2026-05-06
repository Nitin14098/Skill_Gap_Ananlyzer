import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, Circle, ArrowRight, Plus } from 'lucide-react';
import './StudyPlanner.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const StudyPlanner = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch('http://localhost:5000/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId })
        });
        const data = await res.json();
        if (data.success) {
          setTasks(data.tasks);
        }
      } catch (e) {
        console.error("Failed to fetch tasks", e);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [userId]);

  const toggleTask = async (id) => {
    try {
      const res = await fetch('http://localhost:5000/toggle-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, id })
      });
      const data = await res.json();
      if (data.success) {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
      }
    } catch (e) {
      console.error("Failed to toggle task", e);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const res = await fetch('http://localhost:5000/add-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId, 
          title: newTaskTitle,
          time: '12:00 PM',
          duration: '1h'
        })
      });
      const data = await res.json();
      if (data.success) {
        setTasks(prev => [...prev, data.task]);
        setNewTaskTitle('');
        setIsAdding(false);
      }
    } catch (e) {
      console.error("Failed to add task", e);
    }
  };

  if (loading) return <div className="planner-container" style={{padding: '3rem', textAlign: 'center'}}>Loading your schedule...</div>;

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
            {tasks.length > 0 ? tasks.map(task => (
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
            )) : (
              <div className="empty-tasks">
                <p className="text-muted">No tasks for today. Add one below!</p>
              </div>
            )}
          </div>

          {isAdding ? (
            <form onSubmit={handleAddTask} className="add-task-form animate-fade-in" style={{marginTop: '1.5rem'}}>
              <input 
                type="text" 
                placeholder="What are you studying today?"
                className="input-field"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                autoFocus
              />
              <div style={{display: 'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
                <button type="submit" className="btn btn-primary btn-sm" style={{flex: 1}}>Add</button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsAdding(false)}>Cancel</button>
              </div>
            </form>
          ) : (
            <button className="btn btn-primary btn-full" style={{ marginTop: '1.5rem' }} onClick={() => setIsAdding(true)}>
              <Plus size={18} /> Add New Task
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default StudyPlanner;
