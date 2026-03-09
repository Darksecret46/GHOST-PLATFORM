#!/bin/bash

# Ghost Hosting Platform - Automated VPS Setup Script

# 1. Update System
echo "🔄 Updating system packages..."
sudo apt-get update && sudo apt-get upgrade -y

# 2. Install Docker
echo "🐳 Installing Docker..."
sudo apt-get install -y docker.io git curl
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER

# 3. Install Node.js 20 (Latest LTS)
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install PM2 (Process Manager)
echo "🛡️ Installing PM2..."
sudo npm install -g pm2

# 5. Clone Repository
echo "📥 Cloning Ghost Hosting Platform..."
git clone https://github.com/Darksecret46/GHOST-PLATFORM.git
cd GHOST-PLATFORM

# 6. Install Dependencies
echo "📦 Installing project dependencies..."
npm install

# 7. Build Project
echo "🏗️ Building Next.js application..."
npm run build

# 8. Setup Firewall (UFW)
echo "🔥 Configuring Firewall..."
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 3000
sudo ufw --force enable

# 9. Start Application
echo "🚀 Starting application..."
pm2 start ecosystem.config.js
pm2 save
pm2 startup

echo "✅ VPS Setup Complete! Your app is running on port 3000."
echo "➡️  Next Step: Configure your .env file with 'nano .env'"
