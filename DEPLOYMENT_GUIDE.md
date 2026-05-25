# 🌐 Deployment Guide - Share Your Goat Weight Calculator

This guide shows you how to deploy your app online so customers can access it via a web browser.

## Option 1: GitHub Pages (FREE & RECOMMENDED)

### Steps:
1. **Create a GitHub account** (if you don't have one)
   - Go to https://github.com/signup

2. **Create a new repository**
   - Click "New repository"
   - Name it: `goat-weight-calculator`
   - Make it Public
   - Click "Create repository"

3. **Upload your files**
   - Click "uploading an existing file"
   - Drag and drop all files (index.html, styles.css, script.js, README.md)
   - Click "Commit changes"

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Click "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click "Save"

5. **Get your URL**
   - Your app will be live at: `https://YOUR-USERNAME.github.io/goat-weight-calculator/`
   - Share this URL with your customers!

**Time to deploy:** 5-10 minutes  
**Cost:** FREE  
**Custom domain:** Yes (optional)

---

## Option 2: Netlify (FREE & EASIEST)

### Steps:
1. **Go to Netlify**
   - Visit https://www.netlify.com/
   - Click "Sign up" (use GitHub, Google, or email)

2. **Deploy your site**
   - Click "Add new site" → "Deploy manually"
   - Drag and drop your `goat-weight-calculator` folder
   - Wait 30 seconds

3. **Get your URL**
   - Netlify gives you a URL like: `https://random-name-123.netlify.app`
   - You can customize it: Site settings → Change site name

4. **Share with customers**
   - Copy the URL and share it!

**Time to deploy:** 2-3 minutes  
**Cost:** FREE  
**Custom domain:** Yes (optional)

---

## Option 3: Vercel (FREE)

### Steps:
1. **Go to Vercel**
   - Visit https://vercel.com/
   - Click "Sign up" (use GitHub, GitLab, or email)

2. **Deploy**
   - Click "Add New" → "Project"
   - Import from GitHub or drag & drop files
   - Click "Deploy"

3. **Get your URL**
   - Your app will be at: `https://goat-weight-calculator.vercel.app`
   - Share with customers!

**Time to deploy:** 3-5 minutes  
**Cost:** FREE  
**Custom domain:** Yes (optional)

---

## Option 4: Quick Share with ngrok (Temporary)

If you want to share immediately for testing:

1. **Download ngrok**
   - Go to https://ngrok.com/download
   - Sign up for free account
   - Download and install

2. **Run a local server**
   - Open PowerShell in your `goat-weight-calculator` folder
   - Run: `python -m http.server 8000`
   - (Or use: `npx http-server -p 8000`)

3. **Start ngrok**
   - Open another PowerShell window
   - Run: `ngrok http 8000`
   - Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

4. **Share the URL**
   - Anyone can access your app via this URL
   - **Note:** URL expires when you close ngrok

**Time to deploy:** 2 minutes  
**Cost:** FREE  
**Duration:** Temporary (while ngrok is running)

---

## Recommended Approach

**For permanent sharing:** Use **Netlify** (easiest) or **GitHub Pages** (most popular)

**For quick testing:** Use **ngrok**

---

## Custom Domain (Optional)

If you want a custom domain like `goatcalculator.com`:

1. Buy a domain from:
   - Namecheap (https://www.namecheap.com)
   - GoDaddy (https://www.godaddy.com)
   - Google Domains (https://domains.google)

2. Connect it to your hosting:
   - All platforms above (GitHub Pages, Netlify, Vercel) support custom domains
   - Follow their documentation to connect your domain

**Cost:** $10-15/year for domain

---

## Need Help?

If you need assistance with deployment, let me know which option you'd like to use!