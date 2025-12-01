#  Personal Portfolio — MERN + Vite

A fully responsive Personal Portfolio Website built using the MERN Stack (MongoDB, Express, React, Node.js) with Vite on the frontend.  
Includes an admin panel for managing projects with image uploads, authentication, and dynamic content.

---

##  Features

### Frontend (React + Vite)
- Modern, responsive UI  
- Dynamic project rendering from backend  
- Multiple pages (Home, Projects, Contact, Admin)  
- Smooth animations and clean layout  

### Backend (Node.js + Express)
- REST API for portfolio data  
- Project CRUD with authentication  
- Image uploads using Multer  
- JWT auth with protected routes  
- MongoDB database with Mongoose  

### Admin Panel
- Login authentication  
- Add new projects  
- Delete or update projects  
- Upload project images  

---

##  Tech Stack

**Frontend:** React, Vite, Axios, React Router, CSS/Tailwind  
**Backend:** Node.js, Express.js, Multer, JWT, MongoDB, Mongoose  
**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas

---

## 📁 Folder StructureMyPortfolio/
│
├── client/ # React + Vite frontend
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
│ └── vite.config.js
│
├── server/ # Node + Express backend
│ ├── routes/
│ ├── models/
│ ├── middleware/
│ ├── uploads/ # Multer images (ignored in Git)
│ ├── index.js
│ └── package.json
│
├── .env
├── .gitignore
└── README.md

