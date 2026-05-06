import json
import os
import uuid
import traceback
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from flask_bcrypt import Bcrypt
from bson.objectid import ObjectId

app = Flask(__name__)
CORS(app)
bcrypt = Bcrypt(app)

# --- STORAGE ABSTRACTION ---
class Storage:
    def __init__(self):
        self.use_mongo = False
        self.users_collection = None
        self.json_file = "users.json"
        
        try:
            self.client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=2000)
            # Trigger a connection attempt
            self.client.server_info()
            self.db = self.client.skillgap
            self.users_collection = self.db.users
            self.use_mongo = True
            print("Successfully connected to MongoDB")
        except Exception:
            print("Warning: MongoDB not running. Falling back to JSON storage.")
            if not os.path.exists(self.json_file):
                with open(self.json_file, 'w') as f:
                    json.dump([], f)

    def _read_json(self):
        with open(self.json_file, 'r') as f:
            return json.load(f)

    def _write_json(self, data):
        with open(self.json_file, 'w') as f:
            json.dump(data, f, indent=4)

    def find_one(self, query):
        if self.use_mongo:
            if '_id' in query and isinstance(query['_id'], str):
                try:
                    query['_id'] = ObjectId(query['_id'])
                except:
                    pass
            return self.users_collection.find_one(query)
        else:
            users = self._read_json()
            for u in users:
                match = True
                for k, v in query.items():
                    if k == '_id':
                        if u.get('_id') != v:
                            match = False
                            break
                    elif u.get(k) != v:
                        match = False
                        break
                if match:
                    return u
            return None

    def insert_one(self, user):
        if self.use_mongo:
            result = self.users_collection.insert_one(user)
            return str(result.inserted_id)
        else:
            users = self._read_json()
            user['_id'] = str(uuid.uuid4())
            users.append(user)
            self._write_json(users)
            return user['_id']

    def update_one(self, query, update):
        if self.use_mongo:
            if '_id' in query and isinstance(query['_id'], str):
                query['_id'] = ObjectId(query['_id'])
            return self.users_collection.update_one(query, update)
        else:
            users = self._read_json()
            target_id = query.get('_id')
            for u in users:
                if u.get('_id') == target_id:
                    if '$set' in update:
                        for k, v in update['$set'].items():
                            u[k] = v
                    break
            self._write_json(users)
            return True

db_store = Storage()

# Predefined Job Roles (Non-AI Data)
JOB_ROLES = {
    'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
    'Backend Developer': ['JavaScript', 'Node.js', 'SQL', 'MongoDB', 'Docker', 'Git'],
    'Full Stack Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'SQL', 'MongoDB', 'Git'],
    'Data Scientist': ['Python', 'SQL', 'Data Structures', 'Excel', 'Statistics', 'Git'],
    'AI/ML Engineer': ['Python', 'Data Structures', 'SQL', 'Docker', 'Statistics'],
    'Mobile App Developer': ['JavaScript', 'React', 'Git']
}

# Predefined Resources (Non-AI Data)
RESOURCES = {
    'HTML': {'video': 'https://example.com/html', 'notes': 'HTML Basics'},
    'CSS': {'video': 'https://example.com/css', 'notes': 'Styling Guides'},
    'JavaScript': {'video': 'https://example.com/js', 'notes': 'JS Fundamentals'},
    'React': {'video': 'https://example.com/react', 'notes': 'Component Logic'},
    'Node.js': {'video': 'https://example.com/node', 'notes': 'Server creation'},
    'SQL': {'video': 'https://example.com/sql', 'notes': 'Relational Data Basics'},
    'MongoDB': {'video': 'https://example.com/mongo', 'notes': 'NoSQL Patterns'},
    'Python': {'video': 'https://example.com/python', 'notes': 'Python Fundamentals'},
    'Data Structures': {'video': 'https://example.com/dsa', 'notes': 'Algorithms 101'},
    'Docker': {'video': 'https://example.com/docker', 'notes': 'Container basics'},
    'Git': {'video': 'https://example.com/git', 'notes': 'Version Control'},
    'Excel': {'video': 'https://example.com/excel', 'notes': 'Data manipulation'},
    'Statistics': {'video': 'https://example.com/stats', 'notes': 'Basic Probability'}
}

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.json
        email = data.get('email')
        password = data.get('password')
        name = data.get('name')
        
        if not email or not password:
            return jsonify({"error": "Email and password required"}), 400
            
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        user = {
            "email": email,
            "password": hashed_password,
            "name": name,
            "goal": "",
            "careerPath": "",
            "skills": [],
            "experienceLevel": "",
            "xp": 0,
            "streak": 0,
            "rank": "Novice",
            "badges": [],
            "tasks": []
        }
        
        user_id = db_store.insert_one(user)
        return jsonify({"success": True, "userId": user_id, "message": "User registered"})
    except Exception as e:
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.json
        email = data.get('email')
        password = data.get('password')
        
        user = db_store.find_one({"email": email})
        if user and bcrypt.check_password_hash(user['password'], password):
            return jsonify({"success": True, "userId": str(user['_id']), "name": user.get('name', 'User')})
        return jsonify({"error": "Invalid credentials"}), 401
    except Exception as e:
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500

@app.route('/add-skills', methods=['POST'])
def add_skills():
    data = request.json
    user_id = data.get('userId')
    if not user_id:
        return jsonify({"error": "userId required"}), 400
        
    goal = data.get('goal', '')
    career_path = data.get('careerPath', '')
    skills = data.get('skills', [])
    experience = data.get('experienceLevel', '')
    
    try:
        db_store.update_one(
            {'_id': user_id}, 
            {'$set': {
                'goal': goal,
                'careerPath': career_path,
                'skills': skills,
                'experienceLevel': experience
            }}
        )
        return jsonify({"success": True, "message": "Profile updated with skills"})
    except Exception as e:
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 400

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    user_id = data.get('userId')

    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        
        role = user.get('careerPath', 'Frontend Developer') if user else data.get('careerPath', 'Frontend Developer')
        user_skills = set(user.get('skills', [])) if user else set(data.get('skills', []))
        
        required_skills = set(JOB_ROLES.get(role, []))
        
        matched_skills = list(user_skills.intersection(required_skills))
        missing_skills = list(required_skills.difference(user_skills))
        
        total = len(required_skills)
        score = round((len(matched_skills) / total) * 100) if total > 0 else 100
            
        return jsonify({
            "success": True,
            "matched": matched_skills,
            "missing": missing_skills,
            "score": score,
            "required": list(required_skills),
            "targetRole": role
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    user_id = data.get('userId')

    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        role = user.get('careerPath', 'Frontend Developer') if user else data.get('careerPath', 'Frontend Developer')
        user_skills = set(user.get('skills', [])) if user else set(data.get('skills', []))
        
        required_skills = set(JOB_ROLES.get(role, []))
        missing_skills = list(required_skills.difference(user_skills))
        
        recommendations = []
        for skill in missing_skills:
            res = RESOURCES.get(skill, {"video": "#", "notes": f"General {skill} notes"})
            recommendations.append({
                "skill": skill,
                "video_link": res["video"],
                "notes_link": res["notes"]
            })
            
        return jsonify({"success": True, "recommendations": recommendations})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/study-plan', methods=['POST'])
def study_plan():
    data = request.json
    user_id = data.get('userId')

    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        role = user.get('careerPath', 'Frontend Developer') if user else data.get('careerPath', 'Frontend Developer')
        user_skills = set(user.get('skills', [])) if user else set(data.get('skills', []))
        
        required_skills = set(JOB_ROLES.get(role, []))
        missing_skills = list(required_skills.difference(user_skills))
        
        target = missing_skills[0] if len(missing_skills) > 0 else 'Advanced Frameworks'
        
        plan = {
            "focus_skill": target,
            "weeks": [
                {"week": "Week 1", "action": f"Learn basics of {target}"},
                {"week": "Week 2", "action": f"Practice syntax and constraints for {target}"},
                {"week": "Week 3", "action": f"Build a mini project integrating {target} in your stack"}
            ]
        }
        return jsonify({"success": True, "plan": plan})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/gamification', methods=['POST'])
def gamification():
    data = request.json
    user_id = data.get('userId')
    
    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        if not user:
            # Return dummy data for guest
            return jsonify({
                "success": True,
                "xp": 120,
                "streak": 1,
                "rank": "Beginner",
                "badges": [
                    {"name": "First Steps", "achieved": True}
                ]
            })
            
        return jsonify({
            "success": True,
            "xp": user.get('xp', 0),
            "streak": user.get('streak', 0),
            "rank": user.get('rank', 'Novice'),
            "badges": user.get('badges', [])
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/tasks', methods=['POST'])
def get_tasks():
    data = request.json
    user_id = data.get('userId')
    
    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        tasks = user.get('tasks', []) if user else []
        return jsonify({"success": True, "tasks": tasks})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/add-task', methods=['POST'])
def add_task():
    data = request.json
    user_id = data.get('userId')
    task_title = data.get('title')
    
    if not user_id or not task_title:
        return jsonify({"error": "userId and title required"}), 400
        
    try:
        user = db_store.find_one({'_id': user_id})
        if not user:
            return jsonify({"error": "User not found"}), 404
            
        tasks = user.get('tasks', [])
        new_task = {
            "id": str(uuid.uuid4()),
            "title": task_title,
            "completed": False,
            "time": data.get('time', '10:00 AM'),
            "duration": data.get('duration', '1h')
        }
        tasks.append(new_task)
        
        db_store.update_one({'_id': user_id}, {'$set': {'tasks': tasks}})
        return jsonify({"success": True, "task": new_task})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/toggle-task', methods=['POST'])
def toggle_task():
    data = request.json
    user_id = data.get('userId')
    task_id = data.get('id')
    
    if not user_id or not task_id:
        return jsonify({"error": "userId and task id required"}), 400
        
    try:
        user = db_store.find_one({'_id': user_id})
        if not user:
            return jsonify({"error": "User not found"}), 404
            
        tasks = user.get('tasks', [])
        for t in tasks:
            if t['id'] == task_id:
                t['completed'] = not t['completed']
                # Reward XP for completion
                if t['completed']:
                    user['xp'] = user.get('xp', 0) + 50
                break
        
        db_store.update_one({'_id': user_id}, {'$set': {'tasks': tasks, 'xp': user.get('xp', 0)}})
        return jsonify({"success": True, "xp": user.get('xp', 0)})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/progress', methods=['POST'])
def progress():
    data = request.json
    user_id = data.get('userId')
    
    try:
        user = db_store.find_one({'_id': user_id}) if user_id else None
        role = user.get('careerPath', 'Frontend Developer') if user else data.get('careerPath', 'Frontend Developer')
        user_skills = set(user.get('skills', [])) if user else set(data.get('skills', []))
        
        required_skills = set(JOB_ROLES.get(role, []))
        matched = len(user_skills.intersection(required_skills))
        total = len(required_skills)
        percentage = 100 if total == 0 else round((matched / total) * 100)
            
        return jsonify({
            "success": True,
            "percentage": percentage,
            "tasks_completed": matched,
            "total_tasks": total
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)

