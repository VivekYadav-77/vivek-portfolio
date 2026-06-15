<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/VivekYadav-77/vivek-portfolio/main/public/logo.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/VivekYadav-77/vivek-portfolio/main/public/logo.svg">
  <img alt="Portfolio Logo" src="public/logo.svg" width="120">
</picture>

# Developer Portfolio & Cyber-Admin Ecosystem

A modern, high-performance developer portfolio featuring a **custom-built Admin Dashboard** for managing content (projects, experiences, analytics, certificates) dynamically. Built with **Next.js 16, React 19, Tailwind CSS v4, and MongoDB**.

[**Live Preview**](https://your-domain.com) • [**Admin Panel**](#)

</div>

---

<div align="center">

### 🌍 Frontend Public Portfolio
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/dashboard/frontend-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="public/dashboard/frontend-light.png">
  <img alt="Frontend Portfolio Demo" src="public/dashboard/frontend-dark.png" style="border-radius: 8px; max-width: 100%; margin-bottom: 20px;">
</picture>

### 🔐 Cyber-Admin Dashboard
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/dashboard/admin-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="public/dashboard/admin-light.png">
  <img alt="Admin Dashboard Demo" src="public/dashboard/admin-dark.png" style="border-radius: 8px; max-width: 100%;">
</picture>

</div>

---

## 🚀 Features

### 🌍 Frontend (Public Portfolio)
- **Stunning UI/UX**: Designed with sleek aesthetics, micro-animations, and glassmorphism.
- **Theme Toggling**: Seamless light/dark mode support (`next-themes`).
- **Dynamic Content**: Projects, tech stack, education, and achievements are fetched straight from the database.
- **Responsive**: Mobile-first design looking flawless on all screen sizes.

### 🔐 Backend & Admin Dashboard (Cyber-Admin)
- **Secure Authentication**: JWT-based authentication with `bcryptjs` password hashing.
- **Content Management**: Add, edit, or delete projects, skills, certificates, and more on the fly without touching code.
- **Traffic Analytics & Geolocation**: Built-in analytics tracking unique visitors, traffic charts, and location (country/city) natively leveraging Vercel IP headers.
- **Image Uploads**: Integrated with `Cloudinary` for seamless asset management directly from the dashboard.
- **Privacy-First Tracking**: User IPs are hashed using SHA-256 for GDPR-compliant traffic tracking.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | Next.js 16.2 (App Router), React 19 |
| **Styling & UI** | Tailwind CSS v4, Framer Motion |
| **Database & ORM** | MongoDB, Mongoose |
| **Authentication** | JSON Web Tokens (JWT), BcryptJS |
| **Asset Management**| Cloudinary API |
| **Validation** | Zod |

---

## ⚙️ Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/VivekYadav-77/vivek-portfolio.git
cd vivek-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and configure the following variables:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_super_secret_jwt_key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password

# Cloudinary (For image uploads via Admin Panel)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4. Run the development server
```bash
npm run dev
```
Your application will be available at [http://localhost:3000](http://localhost:3000).

---

## 📈 Vercel Deployment & Analytics

This project is optimized for deployment on [Vercel](https://vercel.com). 

**Note on Analytics**: The custom traffic analytics dashboard relies on Vercel's Edge network headers (`x-vercel-ip-country`, `x-vercel-ip-city`). Once deployed to Vercel, the Geographic Region tracking on the Admin Dashboard will automatically begin capturing real traffic data.

---

<div align="center">
  Built with ❤️ by Vivek Yadav
</div>
