<div align="center">
  <br />
  <img src="./src/assests/logo.svg" alt="VYP Logo" width="80" />
  <h2>Vivek Yadav | Full Stack Developer</h2>
  <p>An immersive, interactive developer portfolio featuring a live AI assistant, dynamic app windows, GitHub repository syncing, and a sleek modern UI built on the MERN stack.</p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-18-blue.svg?logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF.svg?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-Utility_First-38B2AC.svg?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Node.js-Backend-339933.svg?logo=node.js&logoColor=white" alt="Node JS" />
    <img src="https://img.shields.io/badge/Gemini-AI_Assistant-8E75B2.svg?logo=googlebard&logoColor=white" alt="Gemini AI" />
  </p>
</div>

---

## 🙋‍♂️ About Me

Hi, I'm **Vivek Yadav**, a dedicated Full Stack Developer based in Lucknow, Uttar Pradesh, India. I specialize in engineering highly interactive, scalable, and responsive web applications using the MERN stack (MongoDB, Express, React, Node.js). I thrive on exploring emerging technologies and resolving complex architectural challenges with clean, efficient code. 

- 📧 **Email**: [shivamyadav9462@gmail.com](mailto:shivamyadav9462@gmail.com)
- 💼 **LinkedIn**: [linkedin.com/in/vivekyadav94](https://www.linkedin.com/in/vivekyadav94/)
- 🐙 **GitHub**: [@VivekYadav-77](https://github.com/VivekYadav-77)

---

## ✨ Key Technical Features

This portfolio is not just a static display of projects, but an immersive web application designed to demonstrate my engineering capabilities:

- 🤖 **Interactive AI CLI (VYP)**: A floating macOS-style terminal embedded globally. Powered by the Google Gemini API, allowing visitors to ask natural-language questions about my resume, tech stack, and experience directly in the browser.
- 🚀 **App Launcher & Window Management**: A custom-built `/apps` ecosystem inside the terminal that launches dynamic, fully functional React window components containing live iframes of my projects with independent drag, resize, and z-index focal behaviors.
- 🔄 **Active Sync Git Pipeline**: Extracts, analyzes, and caches my most recently active public GitHub repositories on the fly.
- 🎨 **Scalable Modular Architecture**: A heavily componentized React architecture explicitly separating functional logic, custom hooks, centralized configuration constants, and pure UI elements.
- 🌗 **Advanced Theming System**: Robust Light and Dark mode capabilities driven seamlessly by custom CSS variables, Tailwind classes, and granular transitions.

---

## 🛠️ Main Technology Stack

| Category | Technologies |
|---|---|
| **Frontend** | React 18, Vite, HTML5, CSS3, Tailwind CSS |
| **Backend & Databases** | Node.js, Express, MongoDB (MERN Stack) |
| **External Integrations** | GitHub REST API, Google Gemini AI API |
| **Deployment** | Vercel / Netlify |

---

## 📂 Project Architecture

The original monolithic architecture was purposely refactored into strict functional boundaries and clear service injection layers to make maintaining and scaling the application effortless:

```text
src/
├── assets/          # Static assets, PDFs, and vector graphics
├── components/      # Modular React UI components (Hero, Navbar, Terminal Widget)
├── constants/       # Global constants (configuration, project data, routing dictionaries)
├── hooks/           # Custom React hooks (useTheme, useTypewriter)
├── services/        # External API integrations (gemini.service.js)
├── styles/          # Global stylesheets and overriding theme design tokens
├── utils/           # Shared helper utilities and formatting abstractions
├── App.jsx          # Root application layout boundary
└── main.jsx         # React DOM entry point
```

---

## 🚀 Local Development Setup

To test the application infrastructure locally:

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm/yarn** installed locally.

### 2. Installation
```bash
git clone https://github.com/VivekYadav-77/portfolio-website.git
cd portfolio-website
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and securely append your internal AI configuration keys for the terminal intelligence:
```env
VITE_GEMINI_API_KEY="your_gemini_api_key_here"
VITE_GEMINI_MODEL="gemini-1.5-flash"
```

### 4. Run Development Server
```bash
npm run dev
```
Navigate your browser to `http://localhost:5173` to interact with the local development build.

---
<div align="center">
  <sub>Built with React, Vite, and lots of coffee. ☕</sub>
</div>
