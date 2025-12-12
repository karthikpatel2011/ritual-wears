#!/bin/bash

# Complete Vercel Deployment Script for Ritual Wears
# This script will deploy your site and configure everything

echo "🚀 Deploying Ritual Wears to Vercel"
echo "===================================="
echo ""

# Step 1: Build the project first
echo "📦 Step 1: Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please fix errors and try again."
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Step 2: Deploy to Vercel
echo "🌐 Step 2: Deploying to Vercel..."
echo ""
echo "When prompted, answer:"
echo "  - Set up and deploy? YES"
echo "  - Which scope? Your account"
echo "  - Link to existing project? NO"
echo "  - Project name? ritual-wears"
echo "  - Directory? ./"
echo "  - Modify settings? NO"
echo ""

vercel --prod

if [ $? -ne 0 ]; then
    echo "❌ Deployment failed!"
    exit 1
fi

echo ""
echo "✅ Deployment successful!"
echo ""

# Step 3: Add environment variables
echo "🔐 Step 3: Adding environment variables..."
echo ""

# Read from .env file and add to Vercel
while IFS='=' read -r key value; do
    # Skip comments and empty lines
    [[ $key =~ ^#.*$ ]] && continue
    [[ -z $key ]] && continue
    
    # Only process VITE_ variables
    if [[ $key == VITE_* ]]; then
        echo "Adding $key..."
        echo "$value" | vercel env add "$key" production preview development
    fi
done < .env

echo ""
echo "✅ Environment variables added!"
echo ""

# Step 4: Redeploy with environment variables
echo "🔄 Step 4: Redeploying with environment variables..."
vercel --prod

echo ""
echo "===================================="
echo "🎉 Deployment Complete!"
echo "===================================="
echo ""
echo "Your site is now live!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. ✅ Site is deployed to Vercel"
echo "2. ✅ Environment variables are configured"
echo ""
echo "3. 🔥 Update Firebase Authorized Domains:"
echo "   - Go to: https://console.firebase.google.com"
echo "   - Select: ritual-wears project"
echo "   - Go to: Authentication → Settings → Authorized domains"
echo "   - Add your Vercel URL (shown above)"
echo ""
echo "4. 🌐 Add Custom Domain (ritualwears.in):"
echo "   - Go to: https://vercel.com/dashboard"
echo "   - Select your project"
echo "   - Go to: Settings → Domains"
echo "   - Add: ritualwears.in"
echo "   - Configure DNS at your domain registrar"
echo ""
echo "===================================="
