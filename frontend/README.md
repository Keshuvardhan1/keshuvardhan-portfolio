# Keshuvardhan Vuddanti - Personal Portfolio 🚀

A modern, fully responsive personal portfolio website built to showcase my projects, technical expertise, and professional experience. 

This project transitioned from a static HTML/CSS site to a full-stack architecture, utilizing a **React.js (Vite)** frontend and a **Node.js/Express.js** backend.

🌐 **Live Demo:** [keshuvardhan-portfolio.netlify.app](https://keshuvardhan-portfolio.netlify.app) *(Update this link if you changed your Netlify domain!)*

---

## ✨ Features

* **Modern UI/UX:** Clean, intuitive design with glassmorphism effects and custom gradient text.
* **Dark/Light Mode:** Seamless toggling between themes with local storage persistence.
* **Fully Responsive:** Optimized for mobile, tablet, and desktop viewing with a custom animated mobile hamburger menu.
* **Scroll Animations:** Smooth reveal animations triggered on scroll using the AOS (Animate On Scroll) library.
* **Full-Stack Ready:** Structured with a dedicated Node.js backend environment ready for future database or API integrations.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js
* Vite (Build Tool)
* Tailwind CSS (Styling)
* AOS (Animations)
* FontAwesome (Icons)

**Backend:**
* Node.js
* Express.js
* CORS & Dotenv

---

## 📂 Project Structure

This repository is structured as a monorepo containing both the frontend and backend environments:

```text
keshuvardhan-portfolio/
├── backend/                # Node.js backend API
│   ├── package.json
│   └── server.js           # Express server entry point
├── frontend/               # React.js frontend application
│   ├── public/             # Static assets (Resume, Hero Image, Favicon)
│   ├── src/
│   │   ├── components/     # Reusable React components (Hero, Navbar, etc.)
│   │   ├── App.jsx         # Main application layout
│   │   └── main.jsx        # React DOM rendering
│   ├── tailwind.config.js  # Tailwind theme & plugin configurations
│   └── package.json
├── .gitignore
└── README.md

💻 Running the Project Locally
To run this project on your local machine, you will need to start both the frontend and backend servers.

Prerequisites
Node.js installed on your machine.

Git installed.

1. Clone the repository
Bash
git clone [https://github.com/Keshuvardhan1/keshuvardhan-portfolio.git](https://github.com/Keshuvardhan1/keshuvardhan-portfolio.git)
cd keshuvardhan-portfolio
2. Start the Backend Server
Open a terminal window and run:

Bash
cd backend
npm install
node server.js
The backend will run on http://localhost:5000

3. Start the Frontend Server
Open a second terminal window and run:

Bash
cd frontend
npm install
npm run dev
The frontend will run on http://localhost:5173

🚀 Deployment
The frontend of this application is automatically deployed and hosted on Netlify.

Base directory: frontend

Build command: npm run build

Publish directory: frontend/dist

📫 Contact
Email: keshuvardhan4299@gmail.com

LinkedIn: linkedin.com/in/keshuvardhan-vuddanti-3a94aa272

GitHub: github.com/Keshuvardhan1

Designed & Built by Keshuvardhan Vuddanti