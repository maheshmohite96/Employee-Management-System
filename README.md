# 🚀 Employee Management System (EMS)

A modern **Employee Management System (EMS)** built using **React.js (Vite)** for managing tasks and employee workflows efficiently.

---

## 📌 Features

* 📋 View all tasks
* ➕ Create new tasks
* ✅ Accept / Complete tasks
* ❌ Mark tasks as failed
* 🔐 Authentication system
* 📊 Dashboard overview
* ⚡ Fast UI using Vite

---

## 🛠️ Tech Stack

**Frontend:**

* React.js (Vite)
* Context API (State Management)
* Tailwind CSS
* JavaScript (ES6)

---

## 📁 Project Structure

```
EMS/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Dashboard/
│   │   ├── TaskList/
│   │   │   ├── AcceptTask.jsx
│   │   │   ├── CompleteTask.jsx
│   │   │   ├── FailedTask.jsx
│   │   │   ├── NewTask.jsx
│   │   │   └── TaskList.jsx
│   │   └── others/
│   │       ├── AllTask.jsx
│   │       ├── CreateTask.jsx
│   │       ├── Header.jsx
│   │       └── TaskListNumbers.jsx
│   │
│   ├── context/
│   │   └── AuthProvider.jsx
│   │
│   ├── utils/
│   │   └── localStorage.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/ems-project.git
cd ems-project
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Run the project

```bash
npm run dev
```

👉 App will run on:

```
http://localhost:5173
```

---

## 🔐 Authentication

* Managed using **Context API**
* User data stored in **localStorage**

---

## 📸 Screenshots (Add here)

* Login Page
* Dashboard
* Task Management UI

---

## 🚀 Future Enhancements

* Backend integration (Node.js + Express)
* MongoDB database support
* JWT authentication
* Role-based access (Admin/User)
* API integration
* Deployment (Vercel / Netlify)

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork and improve the project.

---

## 👨‍💻 Author

**Mahesh Mohite**

---

⭐ If you like this project, give it a star!
