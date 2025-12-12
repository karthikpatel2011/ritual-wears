# 🚀 Quick Vercel Setup - After Initial Deployment

## ⚡ You're Currently Deploying...

Continue answering the Vercel prompts:

```
? Want to modify these settings? → NO (press N)
```

Then Vercel will build and deploy (takes 2-5 minutes).

---

## 🔐 IMMEDIATELY After Deployment Completes

Run these commands to add environment variables:

```bash
cd /home/karthik/Documents/ritual

# Add all environment variables at once
echo "AIzaSyDMc-JVscoojLnV4Pzrps57Fy_cH500UbA" | vercel env add VITE_FIREBASE_API_KEY production preview development

echo "ritual-wears.firebaseapp.com" | vercel env add VITE_FIREBASE_AUTH_DOMAIN production preview development

echo "ritual-wears" | vercel env add VITE_FIREBASE_PROJECT_ID production preview development

echo "ritual-wears.firebasestorage.app" | vercel env add VITE_FIREBASE_STORAGE_BUCKET production preview development

echo "745942246656" | vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID production preview development

echo "1:745942246656:web:818e65c7a60f2dffd5ffe5" | vercel env add VITE_FIREBASE_APP_ID production preview development

echo "dk1ipdswb" | vercel env add VITE_CLOUDINARY_CLOUD_NAME production preview development

echo "ritual-wears-products" | vercel env add VITE_CLOUDINARY_UPLOAD_PRESET production preview development
```

---

## 🔄 Then Redeploy

After adding all variables:

```bash
vercel --prod
```

This will redeploy with the environment variables.

---

## 🔥 Update Firebase

1. Go to: https://console.firebase.google.com
2. Select: **ritual-wears**
3. Go to: **Authentication** → **Settings** → **Authorized domains**
4. Click **Add domain**
5. Add your Vercel URL (e.g., `ritual-wears.vercel.app`)

---

## 🌐 Add Custom Domain

1. Go to: https://vercel.com/dashboard
2. Click your project
3. Go to: **Settings** → **Domains**
4. Click **Add**
5. Enter: `ritualwears.in`
6. Follow DNS instructions

---

## ✅ Done!

Your site will be live at:
- **Vercel:** https://ritual-wears.vercel.app
- **Custom:** https://ritualwears.in (after DNS)
