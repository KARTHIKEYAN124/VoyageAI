# ⚡ 60-Second Deploy Guide

## Option 1: Netlify (Easiest - Recommended)

### Step 1: Create Netlify Account
- Go to: https://app.netlify.com/signup
- Click "GitHub" button
- Authorize GitHub access

### Step 2: Connect Repository
- Click "New site from Git"
- Click "GitHub"
- Search for: `VoyageAI`
- Select: `KARTHIKEYAN124/VoyageAI`

### Step 3: Configure Build
- **Build command**: `pnpm -F @roamai/web build`
- **Publish directory**: `apps/web/dist`
- **Node version**: 18

### Step 4: Deploy
- Click "Deploy site"
- Wait 2-3 minutes
- ✅ **LIVE!** Your URL will appear

**Your Site**: https://[random-name].netlify.app

---

## Option 2: Vercel (Also Very Easy)

### Step 1: Create Vercel Account
- Go to: https://vercel.com/signup
- Click "Continue with GitHub"

### Step 2: Import Repository
- Click "New Project"
- Click "Import Git Repository"
- Search: `VoyageAI`
- Click "Import"

### Step 3: Configure
- **Framework**: Auto-detected as Vite
- **Root Directory**: `apps/web`
- **Build Command**: Auto-filled
- Click "Deploy"

**Your Site**: https://roamai.vercel.app

---

## Option 3: Cloudflare Pages

### Step 1: Create Account
- Go to: https://pages.cloudflare.com
- Click "Sign up"

### Step 2: Connect GitHub
- Click "Connect to Git"
- Authorize GitHub
- Select: `VoyageAI`

### Step 3: Deploy
- Build command: `pnpm -F @roamai/web build`
- Build output: `apps/web/dist`
- Click "Save and Deploy"

**Your Site**: https://roamai.pages.dev

---

## Option 4: GitHub Actions (Free - CI/CD)

### Step 1: Create Netlify Token
1. Go to: https://app.netlify.com/user/applications
2. Click "New access token"
3. Generate token
4. **Copy it** (keep secret!)

### Step 2: Get Site ID
1. Go to: https://app.netlify.com
2. Create new site manually
3. Settings → General
4. Copy "Site ID"

### Step 3: Add GitHub Secrets
1. Go to: https://github.com/KARTHIKEYAN124/VoyageAI
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add:
   - Name: `NETLIFY_AUTH_TOKEN`
   - Value: [Your token from Step 1]
5. Add:
   - Name: `NETLIFY_SITE_ID`
   - Value: [Your site ID from Step 2]

### Step 4: Push to Trigger
```bash
cd F:/VoyageAI
git push
```

GitHub Actions will auto-deploy! 🚀

---

## ✅ Deployment Checklist

After deployment:

- [ ] Visit your live URL
- [ ] See globe emoji 🌍 in browser tab
- [ ] Try selecting a city
- [ ] Test weather display
- [ ] Try the search & filters
- [ ] Generate an itinerary
- [ ] Check mobile responsiveness

---

## 🆘 Troubleshooting

### "Build failed"
```bash
# Test locally first
pnpm install
pnpm -F @roamai/web build
```

### "Cannot find module"
- Clear cache on deployment platform
- Redeploy

### "Weather not loading"
- Check browser console (F12)
- Open-Meteo API might be rate-limited
- Refresh page

### "Icons not showing"
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)

---

## 🎉 You're Live!

Once deployed:
1. Share your URL: `https://your-site.netlify.app`
2. Add to GitHub profile
3. Share on social media
4. Celebrate! 🎊

---

**Recommended**: Use **Netlify** (Option 1) - It's the easiest!

**Most Features**: Use **GitHub Actions** (Option 4) - Automatic deployments

**Fastest Setup**: Use **Vercel** (Option 2) - Instant deployment

Pick your favorite and deploy! 🚀
