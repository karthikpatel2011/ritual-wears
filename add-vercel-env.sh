#!/bin/bash

# Automated Vercel Environment Variables Setup
# Run this AFTER your initial vercel deployment completes

echo "🔐 Adding Environment Variables to Vercel..."
echo "============================================"
echo ""

# Add Firebase variables
echo "📱 Adding Firebase variables..."
echo "AIzaSyDMc-JVscoojLnV4Pzrps57Fy_cH500UbA" | vercel env add VITE_FIREBASE_API_KEY production preview development
echo "ritual-wears.firebaseapp.com" | vercel env add VITE_FIREBASE_AUTH_DOMAIN production preview development
echo "ritual-wears" | vercel env add VITE_FIREBASE_PROJECT_ID production preview development
echo "ritual-wears.firebasestorage.app" | vercel env add VITE_FIREBASE_STORAGE_BUCKET production preview development
echo "745942246656" | vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID production preview development
echo "1:745942246656:web:818e65c7a60f2dffd5ffe5" | vercel env add VITE_FIREBASE_APP_ID production preview development

# Add Cloudinary variables
echo "☁️  Adding Cloudinary variables..."
echo "dk1ipdswb" | vercel env add VITE_CLOUDINARY_CLOUD_NAME production preview development
echo "ritual-wears-products" | vercel env add VITE_CLOUDINARY_UPLOAD_PRESET production preview development

echo ""
echo "✅ All environment variables added!"
echo ""

# Redeploy with environment variables
echo "🔄 Redeploying with environment variables..."
vercel --prod

echo ""
echo "============================================"
echo "🎉 Deployment Complete!"
echo "============================================"
echo ""
echo "✅ Your site is now live with all configurations!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. 🔥 Update Firebase Authorized Domains:"
echo "   Go to: https://console.firebase.google.com"
echo "   Add your Vercel URL to authorized domains"
echo ""
echo "2. 🌐 Add Custom Domain (ritualwears.in):"
echo "   Go to: https://vercel.com/dashboard"
echo "   Add your custom domain in Settings → Domains"
echo ""
echo "3. 🧪 Test Your Site:"
echo "   Visit your Vercel URL and test all features"
echo ""
