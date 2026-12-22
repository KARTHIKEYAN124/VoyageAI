# 🚀 VoyageAI Deployment Guide

## Netlify Deployment (Recommended - Free)

### Option 1: Automatic Deployment (Recommended)

1. **Go to Netlify**
   - Visit: https://www.netlify.com
   - Click "Sign up" (use GitHub account)

2. **Connect GitHub Repository**
   - Click "New site from Git"
   - Choose "GitHub"
   - Select: `KARTHIKEYAN124/VoyageAI`

3. **Configure Build Settings**
   - Build command: (Netlify auto-detects from netlify.toml)
   - Publish directory: `apps/web/dist`
   - Node version: 18.x

4. **Deploy**
   - Click "Deploy site"
   - Netlify builds and deploys automatically
   - Live URL: `https://your-roamai.netlify.app`

### Option 2: Manual Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
cd F:/VoyageAI
netlify deploy --prod

# Your site is now live!
```

---

## Vercel Deployment (Alternative - Free)

### Setup

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "Sign up" (use GitHub account)

2. **Import GitHub Repository**
   - Click "New Project"
   - Import: `KARTHIKEYAN124/VoyageAI`
   - Framework: Vite
   - Root Directory: `apps/web`

3. **Environment Variables**
   - No environment variables needed
   - Open-Meteo API is free and public

4. **Deploy**
   - Click "Deploy"
   - Live URL: `https://your-roamai.vercel.app`

---

## Cloudflare Pages (Alternative - Free)

1. **Go to Cloudflare Pages**
   - Visit: https://pages.cloudflare.com
   - Connect GitHub account

2. **Create Project**
   - Select: `VoyageAI` repository
   - Framework: Vite (auto-detected)
   - Build command: (from netlify.toml)
   - Publish directory: `apps/web/dist`

3. **Deploy**
   - Click "Save and Deploy"
   - Live URL: `https://your-roamai.pages.dev`

---

## GitHub Pages (Simplest - Free)

### Manual Method

```bash
# Build the app
cd F:/VoyageAI/apps/web
pnpm build

# Create gh-pages branch
git checkout --orphan gh-pages
git reset --hard
git commit --allow-empty -m "Init gh-pages"

# Deploy dist folder
git checkout main
git subtree push --prefix apps/web/dist origin gh-pages
```

### Via GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm -F @roamai/web build
      
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./apps/web/dist
```

---

## Domain Setup

### For Netlify/Vercel/Cloudflare

1. **Custom Domain**
   - Settings → Domain Management
   - Add custom domain (e.g., roamai.com)
   - Follow DNS setup instructions

2. **SSL Certificate** (Automatic)
   - All platforms provide free HTTPS
   - Auto-renews annually

### DNS Records

```
Type: A Record
Name: @
Value: (Provided by platform)

Type: CNAME (optional for www)
Name: www
Value: your-roamai.netlify.app
```

---

## Monitoring & Analytics

### Netlify Analytics
- Dashboard → Analytics
- View traffic, performance, errors
- Real-time logs

### Vercel Analytics
- Dashboard → Analytics
- Web Vitals monitoring
- Performance insights

### Google Analytics (Optional)

```html
<!-- Add to index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## Performance Optimization

### Recommended Settings

**Netlify**:
- Asset optimization: ON
- Minify CSS/JS: ON
- Pretty URLs: ON

**Vercel**:
- Output Standalone: Enabled
- Image Optimization: ON

**Cloudflare**:
- Rocket Loader: Enabled
- Minify CSS/JS/HTML: ON

### Cache Control

Add to `netlify.toml`:

```toml
[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## Environment Variables

No environment variables needed!

The application uses:
- 🌦️ **Open-Meteo API** (Free, public, no auth)
- 💾 **IndexedDB** (Browser local storage)
- 📦 **Dexie.js** (Local database)

---

## Troubleshooting

### Build Fails
```bash
# Clear node_modules
pnpm -r exec rm -rf node_modules
pnpm install

# Rebuild
pnpm -F @roamai/web build
```

### Routing Issues
- Netlify/Vercel: netlify.toml configured ✓
- GitHub Pages: Might need `--prefix` for SPA routing

### CORS Issues
- Not applicable (Open-Meteo has CORS enabled)
- IndexedDB is browser-only storage

### Weather Not Loading
- Check Open-Meteo API status
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors

---

## Live Demo Platforms

| Platform | URL Pattern | Setup Time | Cost |
|----------|-------------|-----------|------|
| **Netlify** | `name.netlify.app` | 2 min | FREE |
| **Vercel** | `name.vercel.app` | 2 min | FREE |
| **Cloudflare** | `name.pages.dev` | 5 min | FREE |
| **GitHub Pages** | `username.github.io` | 10 min | FREE |

---

## Production Checklist

- ✅ Build succeeds locally: `pnpm -F @roamai/web build`
- ✅ No console errors
- ✅ All features tested
- ✅ favicon.svg displays
- ✅ Responsive design works
- ✅ Weather API working
- ✅ Itinerary generation works
- ✅ Filters and search functional
- ✅ Mobile responsive tested
- ✅ SEO meta tags included

---

## Post-Deployment

### Monitoring
- Check site daily for first week
- Monitor performance metrics
- Review error logs

### Maintenance
- Keep dependencies updated
- Monitor API status (Open-Meteo)
- Backup GitHub repository

### Marketing
- Share live link: `https://your-roamai.netlify.app`
- Add to GitHub profile
- Share on social media

---

## Support

If deployment fails:
1. Check build logs on platform
2. Verify netlify.toml exists
3. Confirm Node 18+ is set
4. Try manual build locally first
5. Check GitHub Actions for errors

**Live Platforms**:
- Netlify Support: https://support.netlify.com
- Vercel Docs: https://vercel.com/docs
- Cloudflare Community: https://community.cloudflare.com

---

**Your VoyageAI app is ready to go live! 🚀**
