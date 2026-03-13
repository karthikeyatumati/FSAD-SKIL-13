#!/bin/bash
# =====================================================
# SKILL-13: Task 5 - Deploy React build via Nginx
# =====================================================

echo "=========================================="
echo "  Deploying to Nginx..."
echo "=========================================="

# Step 1: Create web root directory
sudo mkdir -p /var/www/skill13

# Step 2: Copy React build to Nginx web root
sudo cp -r ../frontend/build /var/www/skill13/

# Step 3: Copy Nginx config
sudo cp ../nginx/nginx.conf /etc/nginx/sites-available/skill13
sudo ln -sf /etc/nginx/sites-available/skill13 /etc/nginx/sites-enabled/

# Step 4: Test and reload Nginx
sudo nginx -t && sudo systemctl reload nginx

echo ""
echo "✅ Application deployed!"
echo "   Open: http://localhost"
echo "=========================================="
