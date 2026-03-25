# 📚 AI Powered Study Companion

A React JS web app that helps students organize subjects, manage study tasks,
track progress, plan revisions, and get AI-generated study help.

Built as a college project using React JS + Google Gemini API.

---

## 🚀 Features

- **Subjects & Topics** — Organize your syllabus with status tracking
- **Study Tasks** — Create tasks with deadlines and priority levels
- **Progress Dashboard** — Visual charts for completion stats
- **Revision Planner** — Auto-scheduled revision sessions
- **AI Assistant** — Generate summaries, questions & flashcards via Gemini AI

---

## 🛠️ Tech Stack

React JS · React Router DOM · Recharts · React Calendar · React Toastify · Google Gemini API

---

## ⚙️ Setup
```bash
git clone https://github.com/your-username/study-companion.git
cd study-companion
npm install
npm run dev
```

Add your Gemini API key in `src/services/aiService.js`:
```js
const GEMINI_API_KEY = "your_api_key_here";
```

Get a free key at [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

---

## 📁 Structure
```
src/
 ├── components/   # Reusable UI components
 ├── pages/        # Dashboard, Subjects, Tasks, Revision, AI Tools
 ├── context/      # Global state (StudyContext)
 ├── hooks/        # Custom React hooks
 ├── services/     # Gemini API calls
 └── utils/        # Helper functions
```

---

> Made with ❤️ for learning purposes
