# 🚀 Deploy Your Goat Weight Calculator to GitHub

Follow these simple steps to host your app on GitHub and share it with friends!

---

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to: **https://github.com/signup**
2. Enter your email address
3. Create a password
4. Choose a username (e.g., "yourname")
5. Verify your account
6. Click "Create account"

---

## Step 2: Create a New Repository

1. After logging in, click the **"+"** icon in the top-right corner
2. Select **"New repository"**
3. Fill in the details:
   - **Repository name:** `goat-weight-calculator`
   - **Description:** "A web app to calculate goat body weight using measurements"
   - **Visibility:** Select **Public** (so friends can access it)
   - **DO NOT** check "Add a README file" (we already have one)
4. Click **"Create repository"**

---

## Step 3: Upload Your Files

### Option A: Using the Web Interface (Easiest)

1. On your new repository page, click **"uploading an existing file"**
2. Open your `goat-weight-calculator` folder on your computer
3. Select and drag these files to the GitHub page:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `index-alternative.html`
   - `styles-alternative.css`
   - `script-alternative.js`
   - `README.md`
   - `DEPLOYMENT_GUIDE.md`

4. Scroll down and click **"Commit changes"**

### Option B: Using Git Command Line (Advanced)

If you have Git installed:

```bash
cd C:/Users/NajiAttar/Desktop/goat-weight-calculator
git init
git add .
git commit -m "Initial commit: Goat Weight Calculator"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/goat-weight-calculator.git
git push -u origin main
```

---

## Step 4: Enable GitHub Pages

1. In your repository, click **"Settings"** (top menu)
2. Scroll down and click **"Pages"** in the left sidebar
3. Under **"Source"**:
   - Select **"Deploy from a branch"**
   - Choose **"main"** branch
   - Keep folder as **"/ (root)"**
4. Click **"Save"**
5. Wait 1-2 minutes for deployment

---

## Step 5: Get Your Live URL

1. Refresh the Settings > Pages page
2. You'll see a message: **"Your site is live at..."**
3. Your URL will be:
   ```
   https://YOUR-USERNAME.github.io/goat-weight-calculator/
   ```

4. Click the URL to test your app!

---

## Step 6: Share with Friends

### Share the Main Version:
```
https://YOUR-USERNAME.github.io/goat-weight-calculator/
```

### Share the Step-by-Step Version:
```
https://YOUR-USERNAME.github.io/goat-weight-calculator/index-alternative.html
```

**Copy and send these links to your friends!**

---

## 📱 Bonus: Create a Short Link

Make your URL easier to share:

1. Go to **https://bit.ly** or **https://tinyurl.com**
2. Paste your GitHub Pages URL
3. Create a custom short link like: `bit.ly/goat-calc`
4. Share the short link with friends!

---

## 🔄 How to Update Your App Later

If you make changes to your app:

### Using Web Interface:
1. Go to your repository on GitHub
2. Click on the file you want to update
3. Click the pencil icon (Edit)
4. Make your changes
5. Click "Commit changes"
6. Wait 1-2 minutes for the site to update

### Using Git:
```bash
cd C:/Users/NajiAttar/Desktop/goat-weight-calculator
# Make your changes to files
git add .
git commit -m "Updated calculator"
git push
```

---

## ✅ Verification Checklist

- [ ] GitHub account created
- [ ] Repository created and set to Public
- [ ] All files uploaded
- [ ] GitHub Pages enabled
- [ ] Site is live and accessible
- [ ] Tested both versions (index.html and index-alternative.html)
- [ ] Shared link with friends

---

## 🆘 Troubleshooting

**Problem:** Site shows 404 error
- **Solution:** Wait 2-3 minutes after enabling Pages, then refresh

**Problem:** Changes not showing
- **Solution:** Clear browser cache (Ctrl + F5) or wait a few minutes

**Problem:** Can't find Settings > Pages
- **Solution:** Make sure repository is Public, not Private

**Problem:** Files not uploading
- **Solution:** Try uploading files one at a time

---

## 📞 Need Help?

If you encounter any issues:
1. Check that your repository is Public
2. Verify all files are uploaded correctly
3. Make sure GitHub Pages is enabled with "main" branch
4. Wait a few minutes and try again

---

## 🎉 Success!

Once deployed, your friends can:
- Access the calculator from any device
- Use it without installing anything
- Bookmark it for future use
- Share it with others

**Your app is now live on the internet! 🚀**

---

**Example URLs:**
- Main version: `https://yourusername.github.io/goat-weight-calculator/`
- Alternative: `https://yourusername.github.io/goat-weight-calculator/index-alternative.html`

Replace "yourusername" with your actual GitHub username!