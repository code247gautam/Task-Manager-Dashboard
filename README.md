# 🟠 Task Manager Dashboard

A modern, responsive **Task Manager Dashboard** built using **HTML, CSS, and Vanilla JavaScript**.
This project implements a complete **CRUD system (Create, Read, Update, Delete)** with **LocalStorage integration**, allowing users to manage tasks efficiently.

---

## 📌 Project Overview

This application enables users to:

* Add new tasks
* Edit existing tasks
* Delete tasks
* Mark tasks as completed
* Search and filter tasks

All data is stored in the browser using **LocalStorage**, ensuring persistence even after page refresh.

---

## 🚀 Features

### ✅ Core Features

* Add Task
* Edit Task
* Delete Task
* Mark as Completed
* Real-time Search
* Filter (All / Completed / Pending)
* Persistent Data (LocalStorage)

---

### 🎨 UI/UX Features

* Clean and modern dashboard design
* Orange-based color system (color theory applied)
* Fully responsive (mobile, tablet, desktop)
* Interactive hover and feedback states
* Icons used instead of emojis

---

## 🧠 UI/UX Principles Followed

* **Hick’s Law** → Simplified interface
* **Fitts’s Law** → Easy-to-click buttons
* **Visual Hierarchy** → Important actions highlighted
* **Consistency** → Uniform design system
* **Accessibility** → Proper contrast and readability

---

## 🛠️ Tech Stack

* **HTML5** – Structure
* **CSS3** – Styling (Flexbox/Grid)
* **JavaScript (Vanilla)** – Functionality
* **LocalStorage** – Data persistence

---

## 📂 Project Structure

```
/project
 ├── index.html
 ├── style.css
 ├── script.js
 ├── assets/
 │    ├── icons/
 │    └── images/
```

---

## ⚙️ How It Works

### 1. Add Task

* Enter task in input field
* Click add button
* Task is saved and displayed instantly

### 2. Edit Task

* Click edit icon
* Modify task text
* Save changes

### 3. Delete Task

* Click delete icon
* Task is removed permanently

### 4. Mark Complete

* Toggle completion state
* Completed tasks show strikethrough

### 5. Search & Filter

* Search tasks in real-time
* Filter by:

  * All
  * Completed
  * Pending

---

## 💾 Data Storage

Tasks are stored in LocalStorage in JSON format:

```json
{
  "id": 123456,
  "name": "Complete project",
  "completed": false,
  "createdAt": 1710000000000
}
```

---

## 🎨 Design System

### Color Palette (Orange Theme)

* Primary: `#FF6B00`
* Secondary: `#FFA94D`
* Accent: `#FF8C42`
* Background: `#FFF4E6`
* Text: `#1F2937`
* Success: `#22C55E`
* Danger: `#EF4444`

---

### Typography

* Font: **Inter / Poppins**
* Headings: Bold
* Body: Regular

---

### Icons

* Uses **Font Awesome / Material Icons**
* No emojis used

---

## 📱 Responsiveness

* Mobile-first design
* Works on:

  * Mobile
  * Tablet
  * Desktop

---

## 🧪 Testing Checklist

* [ ] Add task works
* [ ] Edit task works
* [ ] Delete task works
* [ ] Mark complete works
* [ ] Search works
* [ ] Filter works
* [ ] Data persists after refresh



## 📸 Screenshots

![Screenshot_30-3-2026_202622_127 0 0 1](https://github.com/user-attachments/assets/6b1fd6f3-fff5-467f-b187-59fd2c1bec84)


## 📄 License

This project is open-source and free to use for learning purposes.

---

## 🙌 Acknowledgements

* Inspired by frontend CRUD concepts
* Built as part of a Full Stack Web Development Internship Task

---
