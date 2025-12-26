# 🔴 Project - Claveteo Front (claveteo-front)

<p align="center">
  <img src="images/BannerRecurso_LogoRojo_Slim.jpg" alt="ANASeguros Banner">
</p>

_A modern and scalable boilerplate for building web applications, migrating to Server-Side Rendering (SSR) with React Router v7 within the Claveteo ecosystem._

---

## 📜 Table of Contents

- [🔴 Project - Claveteo Front (claveteo-front)](#-project---claveteo-front-claveteo-front)
  - [📜 Table of Contents](#-table-of-contents)
  - [🏷️ Description](#️-description)
  - [🏗️ Architecture \& Key Concepts](#️-architecture--key-concepts)
    - [📂 Project Structure](#-project-structure)
    - [✨ Key Features](#-key-features)
    - [🛠️ Key Technologies](#️-key-technologies)
    - [🔏 Security and Permissions](#-security-and-permissions)
  - [🚀 Installation \& Development](#-installation--development)
    - [⚙️ Prerequisites](#️-prerequisites)
    - [🔧 Environment Setup](#-environment-setup)
    - [🎯 Usage](#-usage)
    - [🐳 Docker Usage](#-docker-usage)
  - [✍️ Authors](#️-authors)
  - [🕑 Changelog](#-changelog)

---

## 🏷️ Description

This project, **Claveteo Front**, is the evolution of the call center analysis tool. It is currently in a **migration phase**, transitioning from a traditional SPA to a **Server-Side Rendering (SSR)** architecture using **React Router v7** (formerly Remix).

It serves as the user interface for the Claveteo ecosystem, communicating with the `claveteo-api`. While it adopts the new Routing and SSR capabilities for optimized initial loads and SEO, it preserves existing business logic (Redux/React Query) to ensure a smooth transition.

---

## 🏗️ Architecture & Key Concepts

The architecture has evolved from a static SPA served by Nginx to a **Node.js runtime environment**. The application is served via a custom **Express** server that handles SSR, static asset serving, and proxying API requests in production.

It uses **Runtime Configuration**, meaning environment variables are injected into the process at startup (via Docker/Cloud Run) rather than being burned into the build.

### 📂 Project Structure

```bash
claveteo-front/
├── 📁 app/                       # Remix/React Router application source
│   ├── 📁 assets/                # Static assets (fonts, images)
│   ├── 📁 components/            # Reusable UI components
│   ├── 📁 configs/               # App configurations (e.g., Azure MSAL)
│   ├── 📁 features/              # Feature-sliced modules
│   ├── 📁 routes/                # File-based routing (Remix style)
│   ├── 📄 entry.client.tsx       # Client-side hydration entry point
│   ├── 📄 entry.server.tsx       # Server-side rendering entry point
│   └── 📄 root.tsx               # Root layout and global context
├── 📁 public/                    # Public static files (favicon, robots.txt)
├── 📄 .dockerignore              # Files to ignore in Docker build
├── 📄 .env                       # Local development environment variables
├── 📄 .gitlab-ci.yml             # GitLab CI/CD pipeline configuration
├── 📄 cloudbuild.yaml            # Google Cloud Build configuration
├── 📄 Dockerfile                 # Multi-stage Dockerfile for Node.js SSR
├── 📄 docker-compose.yml         # Local orchestration
├── 📄 package.json               # Dependencies and scripts
├── 📄 react-router.config.ts     # Framework configuration
├── 📄 server.js                  # Custom Express server for production
├── 📄 tailwind.config.ts         # Tailwind CSS v4 configuration
├── 📄 vite.config.ts             # Vite bundler configuration
└── 📄 README.md                  # You are here!

✨ Key Features
Server-Side Rendering (SSR): Improved performance and initial load time powered by React Router v7.
Hybrid Architecture: Combines modern SSR routing with existing Client-Side Fetching (React Query) logic.
Runtime Configuration: Environment variables are loaded at runtime using dotenv and injected into the client via window.ENV, allowing the same Docker image to run in Dev, QA, and Prod.
Custom Production Server: Uses Express with compression and morgan to serve the app and handle API proxying in production environments.
Modern Styling: Upgraded to Tailwind CSS v4 for a streamlined styling experience.
Secure Auth: Integration with Azure AD via MSAL for secure identity management.
🛠️ Key Technologies
Technology	Description
![alt text](https://img.shields.io/badge/React%20Router%20v7-7.10%2B-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
The framework driving the Routing and SSR architecture.
![alt text](https://img.shields.io/badge/Node.js-22.12%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
Runtime environment required for the SSR server.
![alt text](https://img.shields.io/badge/Express-4.21%2B-000000?style=for-the-badge&logo=express&logoColor=white)
Production server handling SSR and static assets.
![alt text](https://img.shields.io/badge/React-19.0%2B-61DAFB?style=for-the-badge&logo=react&logoColor=white)
UI Library (v19).
![alt text](https://img.shields.io/badge/Vite-6.0%2B-646CFF?style=for-the-badge&logo=vite&logoColor=white)
Fast build tool and bundler.
![alt text](https://img.shields.io/badge/Tailwind%20CSS-4.1%2B-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
Utility-first CSS framework (v4).
![alt text](https://img.shields.io/badge/Docker-28.5%2B-0db7ed?style=for-the-badge&logo=docker&logoColor=white)
Containerization for consistent environments.
![alt text](https://img.shields.io/badge/Azure%20AD-MSAL-0078D4?style=for-the-badge&logo=microsoft-azure&logoColor=white)
Authentication provider.
![alt text](https://img.shields.io/badge/Redux%20Toolkit-2.8%2B-764ABC?style=for-the-badge&logo=redux&logoColor=white)
Global state management.
![alt text](https://img.shields.io/badge/React%20Query-3.39%2B-FF4154?style=for-the-badge&logo=react-query&logoColor=white)
Data fetching and server state caching.
🔏 Security and Permissions
Authentication: Managed via Azure AD (MSAL). The app uses a hybrid approach where the token is validated and stored client-side.
Environment Security: Secrets are injected at runtime. The Docker image contains no baked-in secrets.
Proxying: To avoid CORS issues and secure backend communication in production, the Express server acts as a reverse proxy for /api requests using http-proxy-middleware.
🚀 Installation & Development
⚙️ Prerequisites
Node.js: v22.12.0 or higher (Strict requirement for Vite 7+).
Yarn: v1.22+.
Docker: Recommended for simulating production builds.
🔧 Environment Setup
Create a .env file in the root directory. You can copy the template from your .env.dev or .env.example.

cp .env.example .env

PORT=5173
API_BASE_URL=https://your-api-url.com
AZURE_CLIENT_ID=...
AZURE_TENANT_ID=...
# ... other vars

🎯 Usage
Install dependencies:
code
Bash
yarn install
Start Development Server (HMR):
Uses Vite dev server. Reads variables from .env automatically.
code
Bash
yarn dev
# or specific modes
yarn dev:qa
Production Build & Preview (Local):
Builds the client/server bundles and runs the Express production server. Useful to test SSR and the Proxy locally.
code
Bash
yarn build
yarn start
🐳 Docker Usage
To simulate the exact production environment (Cloud Run):
Build and Run with Docker Compose:
This uses the docker-compose.yml to inject variables from your local .env into the container.
code
Bash
docker-compose up --build
Access:
Open http://localhost:5173.
