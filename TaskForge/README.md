# 📝 Drag & Drop  To-Do Board

A simple and interactive Kanban-style To-Do application built with **HTML**, **CSS**, and **Vanilla JavaScript**.

Users can create tasks, drag and drop them across different stages, delete tasks, and store all task data in the browser using **Local Storage**.

---

## 🚀 Live Features

### 📌 Task Creation

* Add new tasks using a modal form
* Enter task title and description
* Tasks are automatically added to the **To Do** column

### 🎯 Drag & Drop

* Move tasks between columns:

  * To Do
  * In Progress
  * Done
* Smooth drag-and-drop experience
* Visual feedback while dragging

### 🗑️ Task Deletion

* Delete tasks instantly
* Task counters update automatically
* Local Storage updates immediately

### 💾 Local Storage Support

* Tasks persist after page refresh
* No backend required
* Data is stored directly in the browser

---

# 📂 Project Structure

```bash
TO-DO/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

# 🛠️ Built With

* HTML5
* CSS3
* JavaScript (ES6)
* Browser Local Storage API

---

# 📸 Application Workflow
![DISPLAY](<Screenshot 2026-06-19 175442.png>)
![ADDING WINDOW](<../Screenshot 2026-06-19 175342.png>)
![DRAG HIGHLIGHTING](<Screenshot 2026-06-19 175417.png>)
![CONSOLE DATA SHOW](<Screenshot 2026-06-19 175537.png>)







## Add Task

1. Click **Add Task**
2. Enter:

   * Task Title
   * Task Description
3. Click **Create Task**
4. Task appears in **To Do**

---

## Move Task

1. Drag any task card
2. Drop it into:

   * To Do
   * In Progress
   * Done
3. Changes are saved automatically

---

## Delete Task

1. Click **Delete**
2. Task is removed instantly
3. Local Storage updates automatically

---

# 💾 Local Storage Implementation

The application uses the browser's Local Storage to save task data.

### Save Data

```javascript
localStorage.setItem(
    "tasks",
    JSON.stringify(tasksData)
);
```

### Read Data

```javascript
const savedTasks = localStorage.getItem("tasks");
```

### Convert Back to JavaScript Object

```javascript
JSON.parse(savedTasks);
```

---

# 📦 Data Format

Tasks are stored in the following structure:

```json
{
  "todo": [
    {
      "title": "Learn JavaScript",
      "desc": "Practice DOM Manipulation"
    }
  ],
  "progress": [
    {
      "title": "Build ToDo App",
      "desc": "Implement Drag and Drop"
    }
  ],
  "done": [
    {
      "title": "Setup Project",
      "desc": "Create Folder Structure"
    }
  ]
}
```

---

# 🔍 How to View Local Storage

### Chrome / Edge

1. Open the application
2. Press **F12**
3. Open **Application** tab
4. Navigate to:

```text
Local Storage
└── http://127.0.0.1:5500
```

5. Click the URL
6. View the saved **tasks** key

---

# 🗑️ Clear Local Storage

### Remove Only Tasks

```javascript
localStorage.removeItem("tasks");
```

### Remove Everything

```javascript
localStorage.clear();
```

---

# 🎓 Concepts Practiced

This project demonstrates:

* DOM Manipulation
* Event Listeners
* Dynamic HTML Creation
* Drag and Drop API
* Local Storage API
* JSON Handling
* State Management
* Responsive UI Design

---

# 🔮 Future Improvements

* Edit Tasks
* Due Dates
* Task Priorities
* Search Tasks
* Task Categories
* Light/Dark Theme Toggle
* Backend Integration
* User Authentication
* Cloud Database Storage

---

# ⚡ Getting Started


### Open Project

Simply open:

```bash
index.html
```

or use VS Code Live Server.

---

# 👨‍💻 Author

Rishi sharma
GitHub: https://github.com/rishi5278

---
intern id = CITS2084 AT CODETECH IT SOLUTION

# ⭐ Show Your Support

If you like this project, please consider giving it a ⭐ on GitHub.
