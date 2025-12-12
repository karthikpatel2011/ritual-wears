# 🚀 Vercel Deployment - Complete Guide

## 📍 Current Status

You're currently in the Vercel deployment process. Here's what to do:

---

## ✅ Step 1: Complete Initial Deployment

Continue with the Vercel prompts you're seeing:

```
? Want to modify these settings? (y/N)
```
**Answer:** Type `N` and press Enter

Vercel will now:
- ✅ Upload your files
- ✅ Install dependencies  
- ✅ Build your project (`npm run build`)
- ✅ Deploy to production

**This takes 2-5 minutes.** Wait for it to complete.

You'll see output like:
```
✅ Production: https://ritual-wears-xxxxx.vercel.app [2m 30s]
```

---

## ⚡ Step 2: Add Environment Variables (AUTOMATED)

**IMMEDIATELY after deployment completes**, run this command:

```bash
cd /home/karthik/Documents/ritual
./add-vercel-env.sh
```

This script will:
- ✅ Add all 8 environment variables to Vercel
- ✅ Redeploy your site with the new configuration
- ✅ Takes about 3-4 minutes total

**All your Firebase and Cloudinary credentials are pre-configured in the script!**

---

## 🔥 Step 3: Update Firebase Authorized Domains

1. Open: https://console.firebase.google.com
2. Select project: **ritual-wears**
3. Go to: **Authentication** → **Settings**
4. Scroll to: **Authorized domains**
5. Click: **Add domain**
6. Enter your Vercel URL (e.g., `ritual-wears.vercel.app`)
7. Click: **Add**

**Also add:**
- `ritualwears.in`
- `www.ritualwears.in`

---

## 🌐 Step 4: Add Custom Domain

### In Vercel Dashboard:

1. Go to: https://vercel.com/dashboard
2. Click on: **ritual-wears** project
3. Go to: **Settings** → **Domains**
4. Click: **Add**
5. Enter: `ritualwears.in`
6. Click: **Add**

### Configure DNS:

Vercel will show you DNS records. Add these at your domain registrar:

**A Record:**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**CNAME Record:**
```
Type: CNAME  
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**Wait 1-48 hours** for DNS propagation (usually 1-2 hours).

---

## 🧪 Step 5: Test Your Site

Visit your Vercel URL and test:

- ✅ Homepage loads correctly
- ✅ Shop page shows products
- ✅ Can add items to cart
- ✅ Can sign in/sign up
- ✅ Admin dashboard works
- ✅ Image uploads work

---

## 📋 Quick Reference

### Your Environment Variables (8 total):
```
VITE_FIREBASE_API_KEY=AIzaSyDMc-JVscoojLnV4Pzrps57Fy_cH500UbA
VITE_FIREBASE_AUTH_DOMAIN=ritual-wears.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ritual-wears
VITE_FIREBASE_STORAGE_BUCKET=ritual-wears.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=745942246656
VITE_FIREBASE_APP_ID=1:745942246656:web:818e65c7a60f2dffd5ffe5
VITE_CLOUDINARY_CLOUD_NAME=dk1ipdswb
VITE_CLOUDINARY_UPLOAD_PRESET=ritual-wears-products
```

### Your URLs:
- **Vercel:** https://ritual-wears.vercel.app (or similar)
- **Custom:** https://ritualwears.in (after DNS setup)
- **Admin:** https://ritualwears.in/admin-login

---

## 🔧 Troubleshooting

### Site loads but shows Firebase errors:
```bash
# Run the environment variables script again
./add-vercel-env.sh
```

### Authentication doesn't work:
- Check Firebase authorized domains
- Make sure you added your Vercel URL

### Images don't upload:
- Verify Cloudinary variables are set
- Check Cloudinary dashboard for errors

### Build fails:
- Check Vercel deployment logs
- Look for error messages
- Verify all dependencies are in package.json

---

## 🎯 Complete Checklist

- [ ] Initial Vercel deployment completed
- [ ] Environment variables added (run `./add-vercel-env.sh`)
- [ ] Site redeployed with env vars
- [ ] Firebase authorized domains updated
- [ ] Custom domain added to Vercel
- [ ] DNS records configured
- [ ] Site tested and working
- [ ] Admin dashboard accessible
- [ ] Products can be added/edited

---

## 🎉 Success!

Once all steps are complete, your site will be:

✅ **Live at:** https://ritualwears.in  
✅ **Secure:** HTTPS enabled automatically  
✅ **Fast:** Global CDN  
✅ **Scalable:** Auto-scaling  
✅ **Free:** $0/month forever  

**Your premium streetwear store is now online!** 🔥

---

## 📞 Need Help?

If you encounter issues:

1. Check Vercel deployment logs
2. Check browser console (F12)
3. Verify environment variables in Vercel dashboard
4. Make sure Firebase domains are authorized
5. Wait for DNS propagation (for custom domain)

**The automated script handles 90% of the setup for you!**
