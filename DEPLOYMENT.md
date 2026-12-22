# Deployment Guide

This guide covers deployment for RoamAI web and mobile applications.

## Prerequisites

- Deployed backend API
- Environment credentials for services
- Build artifacts from CI/CD pipeline

## Web App Deployment

### Cloudflare Pages (Recommended)

#### Setup

1. Connect your GitHub repository to Cloudflare Pages:
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Select "Pages" → "Connect to Git"
   - Authorize GitHub and select your repository

2. Configure build settings:
   - **Framework preset**: None (custom)
   - **Build command**: `pnpm build`
   - **Build output**: `apps/web/dist`
   - **Node.js version**: 20.x

3. Set environment variables:
   - `VITE_API_URL`: Your API endpoint

#### Deployment

Automatic deployment on push to main branch, or manual deployment:

```bash
npm install -g wrangler
wrangler pages deploy apps/web/dist --project-name=roamai
```

### Alternative Platforms

#### Vercel

```bash
vercel --prod
```

Build settings:
- Build command: `pnpm --filter @roamai/web build`
- Output directory: `apps/web/dist`

#### Netlify

```bash
netlify deploy --prod --dir=apps/web/dist
```

#### AWS S3 + CloudFront

```bash
# Build the app
pnpm --filter @roamai/web build

# Deploy to S3
aws s3 sync apps/web/dist s3://your-bucket-name --delete

# Create CloudFront invalidation
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

#### GitHub Pages

1. Update `vite.config.ts` base path
2. Deploy script in package.json
3. Push to `gh-pages` branch

## Mobile App Deployment

### iOS (App Store)

#### Prerequisites

- Apple Developer account
- Certificates and provisioning profiles
- Xcode command line tools

#### Using EAS

1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```

2. Configure iOS build:
   ```bash
   eas build --platform ios
   ```

3. Submit to App Store:
   ```bash
   eas submit --platform ios
   ```

#### Manual Submission

1. Create archive in Xcode
2. Upload to App Store Connect
3. Submit for review

### Android (Google Play)

#### Prerequisites

- Google Play Developer account
- Signing key and keystore
- Google Play Console access

#### Using EAS

1. Configure Android build:
   ```bash
   eas build --platform android
   ```

2. Submit to Google Play:
   ```bash
   eas submit --platform android
   ```

#### Manual APK Building

```bash
cd apps/mobile
eas build --platform android --local
```

Upload APK to Google Play Console.

## Environment Configuration

### Web App

Create `.env.production`:

```env
VITE_API_URL=https://api.production.com
VITE_ENV=production
```

### Mobile App

Create `.env.production`:

```env
EXPO_PUBLIC_API_URL=https://api.production.com
EXPO_PUBLIC_ENV=production
```

## Monitoring & Logging

### Web App

- Cloudflare Analytics for traffic
- Error tracking with Sentry:

```bash
pnpm install @sentry/react
```

### Mobile App

- Firebase Crashlytics:

```bash
pnpm install firebase
```

## CI/CD Pipeline

The monorepo includes GitHub Actions workflows:

- `.github/workflows/ci.yml` - Run tests and type checks
- `.github/workflows/deploy.yml` - Deploy to production

Trigger conditions:
- CI runs on push to main/develop and all PRs
- Deploy runs on push to main only

## Secrets Management

Set in GitHub Actions:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `APPLE_ID`
- `APPLE_PASSWORD`
- `ANDROID_KEYSTORE`

## Database Migrations

For backend API deployments:

```bash
npm run migrate -- up
```

## Cache Invalidation

### Cloudflare Pages

Automatic on deployment.

### CloudFront

```bash
aws cloudfront create-invalidation \
  --distribution-id DISTRIBUTION_ID \
  --paths "/*"
```

## Rollback Procedures

### Cloudflare Pages

1. Go to deployments history
2. Click "Rollback" on previous stable deployment

### Manual Rollback

```bash
# Revert to previous commit
git revert COMMIT_HASH
git push origin main
```

## Performance Optimization

### Web App

1. Enable gzip compression (automatic on Cloudflare)
2. Optimize images with WebP
3. Use CDN for static assets
4. Enable HTTP/2 and HTTP/3
5. Set cache headers:

```javascript
// In Wrangler config
routes: [
  {
    pattern: "/*",
    zone_name: "example.com"
  }
]
```

### Mobile App

1. Enable App Thinning
2. Use dynamic delivery
3. Compress assets
4. Optimize bundle size

## Health Checks

### Web

```bash
curl https://your-app.com/health
```

### Mobile

- Monitor crash rates in Firebase/Sentry
- Check app store reviews
- Monitor API response times

## Scaling

### Web

- Cloudflare automatically scales
- Use Workers for serverless functions
- Cache static assets globally

### Mobile

- EAS manages build infrastructure
- Monitor crash metrics
- Use feature flags for rollouts

## Security Checklist

- [ ] Environment variables configured
- [ ] HTTPS enforced
- [ ] CORS properly configured
- [ ] API rate limiting enabled
- [ ] Auth tokens secure
- [ ] Dependencies updated
- [ ] Security headers set
- [ ] OWASP best practices followed

## Support

For deployment issues:
- Check Cloudflare dashboard
- Review GitHub Actions logs
- Check API logs
- Monitor application metrics

## Post-Deployment

1. Verify functionality on live environment
2. Check performance metrics
3. Monitor error rates
4. Gather user feedback
5. Document any issues
6. Plan for future improvements
