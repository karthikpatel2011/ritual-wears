#!/bin/bash

# Vercel Environment Variables Setup Script
# This script helps you add environment variables to Vercel

echo "🚀 Vercel Environment Variables Setup"
echo "======================================"
echo ""

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm i -g vercel
fi

echo "📋 Your Environment Variables:"
echo "======================================"
echo ""

# Display environment variables
grep "^VITE_" .env 2>/dev/null || {
    echo "❌ .env file not found!"
    exit 1
}

echo ""
echo "======================================"
echo ""
echo "🔧 Next Steps:"
echo ""
echo "1. Go to: https://vercel.com/dashboard"
echo "2. Click on your project: ritual-wears"
echo "3. Go to Settings → Environment Variables"
echo "4. Add each variable above (copy the name and value)"
echo "5. Select all environments: Production, Preview, Development"
echo "6. Click 'Save'"
echo "7. Redeploy your project"
echo ""
echo "OR use this command to add them via CLI:"
echo ""
echo "vercel env add VITE_FIREBASE_API_KEY production"
echo "vercel env add VITE_FIREBASE_AUTH_DOMAIN production"
echo "vercel env add VITE_FIREBASE_PROJECT_ID production"
echo "vercel env add VITE_FIREBASE_STORAGE_BUCKET production"
echo "vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID production"
echo "vercel env add VITE_FIREBASE_APP_ID production"
echo "vercel env add VITE_CLOUDINARY_CLOUD_NAME production"
echo "vercel env add VITE_CLOUDINARY_UPLOAD_PRESET production"
echo ""
echo "======================================"
echo ""
echo "📖 For detailed instructions, see: VERCEL_ENV_SETUP.md"
echo ""
