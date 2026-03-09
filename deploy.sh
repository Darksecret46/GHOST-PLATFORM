#!/bin/bash

# Ghost Hosting Platform - VPS Deployment Script

echo "🚀 Starting deployment of Ghost Hosting Platform..."

# 1. Pull latest changes
echo "📥 Pulling latest changes from git..."
git pull origin main

# 2. Install dependencies
echo "📦 Installing dependencies..."
npm install --production=false

# 3. Build the application
echo "🏗️ Building the Next.js application..."
npm run build

# 4. Run Prisma Migrations
echo "🗄️ Running database migrations..."
npx prisma migrate deploy

# 5. Restart application with PM2
echo "🔄 Restarting application with PM2..."
pm2 restart ecosystem.config.js || pm2 start ecosystem.config.js

# 6. Save PM2 process list
echo "💾 Saving PM2 process list..."
pm2 save

echo "✅ Deployment complete! Ghost Hosting Platform is now online."
