# TaskBoard Pro

A modern **Kanban-style Task Manager** built with **React.js** to manage personal and professional tasks through an intuitive drag-and-drop board.

---

## 📖 Project Overview

TaskBoard Pro is a single-page React application that helps users organize tasks using a Kanban board with three workflow stages:

- 📝 To Do
- 🚀 In Progress
- ✅ Done

The project demonstrates intermediate React development skills, including reusable components, routing, state management, performance optimization, and persistent data storage.

---

## ✨ Features

### Core Features

- ✅ Create new tasks with:
  - Title
  - Description
  - Category
  - Priority
- ✅ Organize tasks into Kanban columns
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation
- ✅ Search tasks by title
- ✅ Filter tasks by category
- ✅ Filter tasks by priority
- ✅ Responsive user interface
- ✅ Dashboard with task statistics
- ✅ Persistent storage using `localStorage`

---

## 🧭 Routing

### Static Routes

- Dashboard
- Board
- About

### Dynamic Routes

- Task Detail (`/tasks/:taskId`)
- Category View

---

## 🛠 Tech Stack

- React 18
- Vite
- React Router v6
- React Hooks
  - `useState`
  - `useEffect`
  - `useReducer`
  - `useMemo`
  - `useCallback`
- Higher Order Component (HOC)
- React.memo
- CSS
- localStorage

---

# 🚀 Getting Started

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

---

## Clone the Repository

```bash
git clone https://github.com/yourusername/taskboard-pro.git

cd taskboard-pro
```

> Replace **yourusername** with your GitHub username.

---

## Install Dependencies

```bash
npm install
```

---

## Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

# 📁 Project Structure

```text
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── TaskCard.jsx
│   └── withLoading.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Board.jsx
│   ├── TaskDetail.jsx
│   ├── CategoryView.jsx
│   ├── About.jsx
│   └── NotFound.jsx
│
├── data/
│   └── mockTasks.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# ⚛ React Concepts Demonstrated

| Concept | Implementation | Purpose |
|----------|----------------|---------|
| `useReducer` | Board | Centralized task management |
| `useState` | Multiple Components | Form and UI state |
| `useEffect` | Dashboard & Board | Side effects and localStorage synchronization |
| `useMemo` | Dashboard & Board | Optimized filtering and statistics |
| `useCallback` | Board | Stable callback functions |
| `React.memo` | TaskCard | Prevent unnecessary re-renders |
| Higher Order Component | withLoading | Reusable loading functionality |
| React Router | App | Static and dynamic routing |
| Virtual DOM Best Practices | Throughout | Efficient rendering with proper keys |

---

# 📸 Screenshots

Add screenshots of your application here.

Suggested screenshots:

- Dashboard
- Kanban Board
- Task Detail Page
- Category View
- About Page

---

# 🔮 Future Improvements

- Drag & Drop using **dnd-kit**
- Dark Mode
- Context API for global state management
- Unit testing with React Testing Library
- Export tasks as JSON
- User authentication
- Backend integration

---

# 📚 Learning Outcomes

This project demonstrates practical experience with:

- Component-based architecture
- State management using React Hooks
- Client-side routing
- Performance optimization
- Reusable component design
- Persistent browser storage
- Responsive UI development
- Clean project organization

---

# 🎯 Purpose

TaskBoard Pro was developed as an intermediate React project to strengthen core React concepts and best practices while building a practical task management application.

---

## 👨‍💻 Author

**Muhammad Anas**

GitHub: https://github.com/muhammad-anas-15

---
