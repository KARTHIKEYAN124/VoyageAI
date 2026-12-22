# VoyageAI Deployment Guide

Deploy VoyageAI to Cloudflare Pages for FREE with zero infrastructure costs.

## 1. Prerequisites

- Cloudflare account (free tier)
- GitHub account with this repository
- Node.js 20+ and pnpm installed locally

## 2. GitHub Setup

1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/YOURUSERNAME/roamai.git
   git branch -M main
   git push -u origin main
   ```

2. Create a new repository on github.com if you haven't already

## 3. Cloudflare Setup

1. Go to https://dash.cloudflare.com
2. Sign up for a free account
3. Navigate to **Workers & Pages** → **Pages**
4. Click **Create a project** → **Connect to Git**
5. Authorize GitHub and select the `roamai` repository
6. Configure deployment:
   - **Framework preset**: Vite
   - **Build command**: `pnpm install && pnpm -r run build`
   - **Build output directory**: `apps/web/dist`
   - **Node version**: 20

7. Create environment variables if needed
8. Click **Save and Deploy**

## 4. Enable GitHub Actions Deployment (Optional)

For automatic deployment on every push to main:

1. In Cloudflare, go to your Pages project → **Settings**
2. Copy your Account ID and create an API token
3. In GitHub repository → **Settings** → **Secrets and variables** → **Actions**
4. Add secrets:
   - `CLOUDFLARE_API_TOKEN`: Your Cloudflare API token
   - `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID

The `.github/workflows/deploy.yml` will automatically deploy on push to main.

## 5. Custom Domain

1. In Cloudflare Pages project settings
2. Go to **Custom domains**
3. Add your custom domain (optional)
4. Update DNS records as instructed

## 6. Local Testing

Before deploying, test locally:

```bash
pnpm install
pnpm build
pnpm preview
```

Visit http://localhost:5173 to test the built application.

## 7. Post-Deployment

After deployment, your application will be live at:
- `https://roamai.pages.dev` (default)
- Or your custom domain if configured

## 8. Monitoring

Monitor deployment status:
- Cloudflare Pages dashboard shows build logs
- GitHub Actions shows workflow status (if enabled)
- Check performance metrics in Cloudflare Analytics

## 9. Troubleshooting

### Build fails
- Check GitHub Actions logs
- Verify build command: `pnpm -r run build`
- Ensure output directory is `apps/web/dist`

### Module not found errors
- Run `pnpm install` locally
- Check monorepo setup with `pnpm -r list`

### TypeScript errors
- Ensure `tsconfig.json` exists in all packages
- Run `pnpm type-check` locally to verify

## 10. Zero-Cost Hosting Benefits

✅ Free static hosting
✅ Free HTTPS
✅ Free CDN
✅ 500 builds/month on free plan
✅ Unlimited bandwidth
✅ One-click git deployments
✅ Automatic SSL certificates
✅ Global edge network

Total monthly cost: **€0**

---

For more details, visit:
- Cloudflare Pages: https://pages.cloudflare.com
- Cloudflare Docs: https://developers.cloudflare.com/pages
