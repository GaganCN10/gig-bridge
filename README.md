# JobJourney Web App

## 📁 Project Structure
- `frontend/`: HTML, CSS, and JS for users
- `backend/`: Node.js + Express API server with MongoDB

## ⚙️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
node server.js
```

Ensure MongoDB is running on `mongodb://localhost:27017/jobjourney`.

### 2. Frontend Usage
Open `frontend/index.html` in your browser. Users can:
- Sign up as Student or Employer
- Log in
- Press "Start Your Journey" to access job features

### 3. Features
- Students can see and express interest in jobs
- Employers can post jobs
- All user and job data stored in MongoDB
- Jobs disappear when no slots are left