# RuDRA Lab Website Clone — Complete Setup Guide
# ================================================
# Stack: Pure HTML + CSS + JS (no build tools needed)
# Web Server: Nginx
# OS: Ubuntu / Debian (or any Linux)
# ================================================


# ─────────────────────────────────────────────
# STEP 1: Install Nginx
# ─────────────────────────────────────────────
sudo apt update
sudo apt install nginx -y

# Verify Nginx is installed
nginx -v


# ─────────────────────────────────────────────
# STEP 2: Start and Enable Nginx
# ─────────────────────────────────────────────
sudo systemctl start nginx
sudo systemctl enable nginx       # Auto-start on reboot

# Check status
sudo systemctl status nginx


# ─────────────────────────────────────────────
# STEP 3: Copy Website Files
# ─────────────────────────────────────────────
# Create the website folder
sudo mkdir -p /var/www/rudra-website

# Copy your index.html (and any other assets)
sudo cp index.html /var/www/rudra-website/

# Set correct permissions
sudo chown -R www-data:www-data /var/www/rudra-website
sudo chmod -R 755 /var/www/rudra-website


# ─────────────────────────────────────────────
# STEP 4: Configure Nginx
# ─────────────────────────────────────────────
# Copy the nginx config to Nginx's sites-available folder
sudo cp nginx.conf /etc/nginx/sites-available/rudra-website

# Enable the site (create a symlink)
sudo ln -s /etc/nginx/sites-available/rudra-website /etc/nginx/sites-enabled/

# Remove the default Nginx site (optional but recommended)
sudo rm -f /etc/nginx/sites-enabled/default

# Test the config for errors
sudo nginx -t


# ─────────────────────────────────────────────
# STEP 5: Reload / Restart Nginx
# ─────────────────────────────────────────────
sudo systemctl reload nginx
# OR
sudo systemctl restart nginx


# ─────────────────────────────────────────────
# STEP 6: Open in Browser
# ─────────────────────────────────────────────
# If running locally:
#   http://localhost
#
# If on a remote server (use your server's public IP):
#   http://YOUR_SERVER_IP
#
# Find your IP with:
curl ifconfig.me


# ─────────────────────────────────────────────
# STEP 7 (Optional): Use a Custom Domain
# ─────────────────────────────────────────────
# 1. Edit nginx.conf and change:
#      server_name localhost;
#    to:
#      server_name yourdomain.com www.yourdomain.com;
#
# 2. Point your domain's A record (in DNS settings) to your server IP
#
# 3. Reload Nginx:
sudo systemctl reload nginx


# ─────────────────────────────────────────────
# STEP 8 (Optional): Enable HTTPS with Let's Encrypt
# ─────────────────────────────────────────────
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Certbot will automatically update your nginx.conf for HTTPS
# Certificates auto-renew via a cron job


# ─────────────────────────────────────────────
# FIREWALL (UFW) — Allow HTTP and HTTPS
# ─────────────────────────────────────────────
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status


# ─────────────────────────────────────────────
# USEFUL NGINX COMMANDS
# ─────────────────────────────────────────────
sudo nginx -t                          # Test config
sudo systemctl start nginx             # Start
sudo systemctl stop nginx              # Stop
sudo systemctl restart nginx           # Restart
sudo systemctl reload nginx            # Reload (zero-downtime)
sudo systemctl status nginx            # Check status
cat /var/log/nginx/rudra_access.log   # View access logs
cat /var/log/nginx/rudra_error.log    # View error logs


# ─────────────────────────────────────────────
# FILE STRUCTURE
# ─────────────────────────────────────────────
# /var/www/rudra-website/
# └── index.html                ← Your website
#
# /etc/nginx/sites-available/
# └── rudra-website             ← Your Nginx config
#
# /etc/nginx/sites-enabled/
# └── rudra-website → ...       ← Symlink (active site)
