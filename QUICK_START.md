# VoyageAI Quick Start Guide

Deploy your intelligent travel planning app to production in 5 minutes.

## 🚀 Fast Track Deployment

### Step 1: Create GitHub Repository (2 minutes)

```bash
cd F:\VoyageAI
git remote add origin https://github.com/YOUR_USERNAME/roamai.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Cloudflare Pages (3 minutes)

1. Visit https://dash.cloudflare.com (create free account if needed)
2. Click **Workers & Pages** → **Pages**
3. Click **Create a project** → **Connect to Git**
4. Select the **roamai** repository
5. Set build command: `pnpm install && pnpm -r run build`
6. Set output directory: `apps/web/dist`
7. Click **Deploy**

Done! Your app is live at `https://roamai.pages.dev`

## 💻 Local Development

### Setup

```bash
cd F:\VoyageAI
pnpm install
pnpm dev
```

Visit `http://localhost:5173` in your browser.

### Build for Production

```bash
pnpm build
pnpm preview
```

## 📁 Project Structure

```
VoyageAI/
├── apps/web/           # React web app
├── packages/           # Shared libraries
│   ├── planning-engine/
│   ├── context-fusion/
│   └── local-storage/
└── .github/            # CI/CD workflows
```

## 🎯 Key Features

✅ Intelligent trip planning  
✅ Offline-capable PWA  
✅ Responsive design  
✅ Zero infrastructure costs  
✅ Deploy in seconds  

## 📊 Application Stats

- **Bundle size**: 267 KB
- **Build time**: ~6 seconds
- **Deployment**: Zero-cost Cloudflare Pages
- **Performance**: Lightning-fast CDN

## 🔧 Customization

### Add a New City

Edit `packages/planning-engine/src/engine.ts`:

```typescript
const ATTRACTION_DATA: Record<string, Activity[]> = {
  berlin: [...],
  amsterdam: [...],
  barcelona: [...],
  // Add your city here:
  paris: [
    {
      id: '5',
      name: 'Eiffel Tower',
      coordinates: [48.8584, 2.2945],
      category: 'landmarks',
      startTime: new Date(),
      endTime: new Date(),
      duration: 90,
      estimatedCost: 25,
      rating: 4.9,
      description: 'Iconic Paris landmark'
    }
  ]
};
```

Then rebuild: `pnpm build`

### Change Colors

Edit `apps/web/src/App.css`:

```css
:root {
  --primary: #3b82f6;      /* Change this color */
  --secondary: #8b5cf6;
  --success: #10b981;
  /* ... more colors ... */
}
```

## 🆘 Troubleshooting

### "Build failed"
→ Check `pnpm -r run build` output locally

### "Module not found"
→ Run `pnpm install` again

### "Port 3000 already in use"
→ Use different port: `pnpm dev -- --port 3001`

## 📚 More Information

- **Full deployment guide**: See `DEPLOY_TO_CLOUDFLARE.md`
- **Project status**: See `PROJECT_STATUS.md`
- **Architecture docs**: See `ARCHITECTURE.md`

## ✨ Next Steps

1. ✅ Deploy to Cloudflare Pages (you are here!)
2. Add your GitHub username to the repo
3. Customize cities and attractions
4. Add custom domain (optional)
5. Monitor analytics in Cloudflare

---

**Total deployment time**: ~5 minutes  
**Total cost**: €0/month  
**Live status**: Ready to deploy!

For questions, check the documentation files or run:
```bash
pnpm dev
```

Happy traveling! 🌍✈️
