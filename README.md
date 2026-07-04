# ⚔️ TeamForge

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-🚀?style=for-the-badge&color=007acc&labelColor=20232a" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/Gen--AI-Integrated-💡?style=for-the-badge&color=8a2be2&labelColor=20232a" alt="Gen-AI" />
  <img src="https://img.shields.io/badge/GitHub-OAuth-333?style=for-the-badge&logo=github&labelColor=20232a" alt="GitHub Auth" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge&labelColor=20232a" alt="License" />
</p>

<p align="center">
  <strong>GuildForge</strong> is an elite, full-stack ecosystem designed specifically for developers, creators, and engineering squads to form cross-functional "Guilds," orchestrate complex project workflows, and leverage bleeding-edge generative AI to supercharge team execution.
</p>

<p align="center">
  <a href="#-key-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-database-schema">Database Schema</a> •
  <a href="#-installation--setup">Setup</a> •
  <a href="#-api-documentation">API Docs</a>
</p>

---

## 🌌 Overview

GuildForge reimagines standard project management tools into a fluid workspace. Moving beyond a standard "everything-app", it bridges the gap between atomic day-to-day coordination and high-level analytical oversight. Built on the **MERN** pipeline and fortified by **Google Gemini Gen-AI models**, GuildForge serves as a smart engine that helps teams map out milestones, clear design bottlenecks, and automate administrative tasks like meeting logs and task breakdowns.

---

## ⚡ Key Features

### 🔐 Seamless, Dual-Layer Authentication
* **Traditional Strategy:** Secure custom registration and logging via email, protected with password scrambling hooks via `bcryptjs` and stateless session enforcement utilizing `jsonwebtoken`.
* **Developer-First Strategy:** Zero-friction, frictionless one-click authentication leveraging **GitHub OAuth 2.0** pipeline through custom passport middleware hooks.

### 🤖 Intelligent Gen-AI Integrations (Powered by Gemini)
* **The "Decompose Task" Core:** Automatically split high-level monolithic project descriptions (e.g., *"Set up secure payment infrastructure"*) into granular, distinct, and actionable items with isolated complexity bounds.
* **Standup & Live Conversation Digesting:** Ingest messy, unorganized developer chat histories or direct transcript blocks from daily updates to automatically map action tasks and tag active assignees.
* **Predictive Dashboard Blockers:** Deep contextual processing over overdue timelines or pending review workflows to surface instant project health summaries and identify team bottlenecks before they impact production velocity.

### 💼 High-Velocity Project Workspaces
* Interactive boards, multi-tier assignment blocks, and clear contextual columns.
* Clean responsive layout adopting a dark-mode profile layered with vibrant high-contrast accents tailored for modern engineering teams.[cite: 1]

---

## 🛠️ Tech Stack

### Frontend & Core Interface
* **React.js (Vite)** — Ultra-fast, declarative component-based user interface.[cite: 1]
* **Tailwind CSS** — Utility-first layouts using custom color palettes with neon accents.[cite: 1]
* **Lucide React** — Minimalistic icons for dashboard interactions.[cite: 1]

### Backend & API Framework
* **Node.js & Express.js** — Asynchronous backend services layer running modular controllers.[cite: 1]
* **Passport.js** — Pluggable authentication strategy suite managing custom session flows.[cite: 1]
* **JSON Web Tokens** — Stateless secure information delivery vector between clients and servers.[cite: 1]

### Database & Persistence
* **MongoDB Atlas** — Flexible Document-based JSON database cluster architecture.[cite: 1]
* **Mongoose ODM** — Strongly typed model declaration and lifecycle hooks.[cite: 1]

---

## 🏗️ Architecture & Folder Structure

GuildForge implements a highly modular structure isolating configuration layers, document definitions, and request routing to prevent architectural collapse as features grow:[cite: 1]

```text
guildforge-backend/
├── src/
│   ├── config/         # Database cluster bindings & Passport Strategy instances
│   ├── controllers/    # Route handler logic mapping operations to database
│   ├── middleware/     # JWT verification guards & explicit input data filters
│   ├── models/         # Strongly typed Mongoose Document definitions
│   ├── routes/         # Clean REST endpoint route declarations
│   └── app.js          # Express app setup and core operational middleware pipelines
├── .env                # Local environmental variables & secret keys
└── package.json        # Service dependency records
