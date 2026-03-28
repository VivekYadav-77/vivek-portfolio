<div align="center">
  <br />
  <img src="../PortfolioWebsite/src/assests/logo.svg" alt="VYP Logo" width="80" />
  <h1>Interactive Developer Portfolio</h1>
  <p>An immersive, terminal-inspired developer portfolio featuring a live AI assistant, dynamic GitHub repository syncing, and a sleek modern UI.</p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-18-blue.svg?logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/Vite-6.0-646CFF.svg?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Gemini-AI_Assistant-8E75B2.svg?logo=googlebard&logoColor=white" alt="Gemini AI" />
  </p>
</div>

<br />

<!-- 📸 Replace this with an actual screenshot of your site once deployed -->
<!-- ![Portfolio Preview](./screenshot.png) -->

## ✨ Key Features

- 🤖 **Interactive AI Help Widget (VYP)**: A floating macOS-style terminal embedded directly in the site. Powered by the Google Gemini API, it lets users interactively ask questions about my resume, tech stack, and experience.
- 🔄 **Active Sync Git Pipeline**: Dynamically fetches, analyzes, and caches my most recently active public GitHub repositories on the fly.
- 🎨 **Scalable Modular Architecture**: A heavily componentized React architecture separating logic, utilities, configuration constants, and UI components cleanly.
- 🌗 **Advanced Theming System**: Robust Light and Dark mode using custom CSS variables, Tailwind classes, and smooth transitions.
- 📈 **Dynamic Typography & Animations**: Integrates smooth scrolling, intersection observers for scroll-spying, typewriter effects, and micro-hover animations.
- 🌐 **System Topology Map**: A unique, visually engaging representation of my skills and technology stack visually laid out as interconnected nodes.

## 🛠️ Tech Stack

- **Frontend Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) (with extensive custom design tokens)
- **External Services**: GitHub REST API (for live repository data), Google Gemini API (for AI assistant context)
- **Deployment**: Vercel / Netlify (Recommended)

## 📂 Project Architecture

The repository was purposely refactored to maintain strict functional boundaries and make scaling the portfolio effortless:

```text
src/
├── assets/          # Static assets (images, PDFs)
├── components/      # Modular React UI components (Hero, Navbar, Terminal Widget)
├── constants/       # Global constants (configuration, project data, colors)
├── hooks/           # Custom React hooks (useTheme, useTypewriter)
├── services/        # External integrations (gemini.service)
├── styles/          # Global stylesheets and overriding theme tokens
├── utils/           # Helper utilities
├── App.jsx          # Root application component
└── main.jsx         # React DOM entry point
```

## 🚀 Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/VivekYadav-77/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory and add your AI API keys for the helper terminal:
   ```env
   VITE_GEMINI_API_KEY="your_gemini_api_key_here"
   VITE_GEMINI_MODEL="gemini-1.5-flash"  # or gemini-1.5-pro
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` to view it in the browser.

## 📝 Customization Guide

If you are using this as inspiration, configuring the content is minimal:
- Update `src/constants/projects.js` to change the project showcase.
- Update `src/constants/helpWidget.js` to change the AI identity (Name, URLs, Resume Links).
- Update `src/constants/devPipeline.js` to link your own GitHub username for the live repository cards.

## 🤝 Let's Connect

**Vivek Yadav** — Full Stack Developer  
---

<div align="center">
  <sub>Built with React, Vite, and lots of coffee. ☕</sub>
</div>
