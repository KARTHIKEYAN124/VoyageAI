#!/bin/bash
set -e

echo "🔍 RoamAI Build Verification"
echo "================================"
echo ""

echo "✓ Checking Node.js version..."
node --version

echo "✓ Checking pnpm version..."
pnpm --version

echo "✓ Installing dependencies..."
pnpm install --no-frozen-lockfile 2>&1 | tail -3

echo ""
echo "✓ Building all packages..."
pnpm -r run build 2>&1 | tail -10

echo ""
echo "✓ Checking build output..."
if [ -d "apps/web/dist" ]; then
  echo "✅ Web app built successfully"
  ls -lh apps/web/dist/index.html
  du -sh apps/web/dist/
else
  echo "❌ Build directory not found"
  exit 1
fi

echo ""
echo "✅ All checks passed!"
echo ""
echo "Next steps:"
echo "1. Set up GitHub repository"
echo "2. Connect to Cloudflare Pages"
echo "3. See DEPLOY_TO_CLOUDFLARE.md for detailed instructions"
echo ""
echo "To run locally: pnpm dev"
