# Ghost Hosting Platform

A futuristic hosting engine for bots and applications, built with Next.js, Three.js, and Docker.

## 🚀 Getting Started (Local Development)

### 1. Prerequisites
- **Node.js** (v18 or newer)
- **Docker Desktop** (Must be running)
- **Git**

### 2. Setup
1. Clone the repository: `git clone <repo-url>`
2. Install dependencies: `npm install`
3. Create a `.env` file (copy from `.env.example`) and add your credentials.
4. Set up the database:
   ```bash
   npx prisma migrate dev
   ```
5. Start the development server: `npm run dev`

### 3. Docker Integration
The platform automatically detects if you are on Windows or Linux and connects to the Docker socket. Ensure Docker Desktop is running before starting the app.

---

## ☁️ VPS Deployment (Production)

### 1. VPS Requirements
- **OS:** Ubuntu 22.04 LTS (Recommended)
- **Docker:** Installed and user added to `docker` group.
- **PostgreSQL:** Installed and database created.

### 2. Deployment Steps
We've included a `deploy.sh` script to automate the process:
1. SSH into your VPS.
2. Clone the repository.
3. Configure your `.env` with production credentials.
4. Run the deployment script:
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

### 3. Process Management
The app uses **PM2** to stay online. You can manage it with:
- `pm2 list` - Show running processes.
- `pm2 logs` - View application logs.
- `pm2 restart ghost-hosting-platform` - Restart the app.

---

## 🛠️ Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Database:** Prisma + PostgreSQL
- **Engine:** Dockerode (Docker API)
- **Styling:** TailwindCSS v4 + Framer Motion
- **3D Visuals:** Three.js (@react-three/fiber)
- **Payments:** Safaricom M-Pesa (Daraja API)
