# 🔐 Vercel Environment Variables Setup

## ⚠️ IMPORTANT: Add These IMMEDIATELY After Deployment

Your app will NOT work without these environment variables!

---

## 📋 **Step 1: Get Your Environment Variables**

You need to copy these from your local `.env` file:

```bash
# View your .env file
cat /home/karthik/Documents/ritual/.env
```

Copy all the values starting with `VITE_`

---

## 🌐 **Step 2: Add to Vercel Dashboard**

### Method 1: Via Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard:**
   - Open: https://vercel.com/dashboard
   - Click on your project: **ritual-wears**

2. **Navigate to Settings:**
   - Click **Settings** tab
   - Click **Environment Variables** in left sidebar

3. **Add Each Variable:**

   Click **Add New** and enter these one by one:

   **Firebase Variables:**
   ```
   Name: VITE_FIREBASE_API_KEY
   Value: [Your API key from .env]
   Environment: Production, Preview, Development (select all)
   ```

   ```
   Name: VITE_FIREBASE_AUTH_DOMAIN
   Value: [Your auth domain from .env]
   Environment: Production, Preview, Development
   ```

   ```
   Name: VITE_FIREBASE_PROJECT_ID
   Value: [Your project ID from .env]
   Environment: Production, Preview, Development
   ```

   ```
   Name: VITE_FIREBASE_STORAGE_BUCKET
   Value: [Your storage bucket from .env]
   Environment: Production, Preview, Development
   ```

   ```
   Name: VITE_FIREBASE_MESSAGING_SENDER_ID
   Value: [Your sender ID from .env]
   Environment: Production, Preview, Development
   ```

   ```
   Name: VITE_FIREBASE_APP_ID
   Value: [Your app ID from .env]
   Environment: Production, Preview, Development
   ```

   **Cloudinary Variables:**
   ```
   Name: VITE_CLOUDINARY_CLOUD_NAME
   Value: [Your cloud name from .env]
   Environment: Production, Preview, Development
   ```

   ```
   Name: VITE_CLOUDINARY_UPLOAD_PRESET
   Value: [Your upload preset from .env]
   Environment: Production, Preview, Development
   ```

4. **Save All Variables**

5. **Redeploy:**
   - Go to **Deployments** tab
   - Click the three dots (...) on latest deployment
   - Click **Redeploy**
   - Check **Use existing Build Cache**
   - Click **Redeploy**

---

### Method 2: Via Vercel CLI (Faster)

```bash
# Navigate to your project
cd /home/karthik/Documents/ritual

# Add environment variables from .env file
vercel env pull .env.local

# Or add them manually:
vercel env add VITE_FIREBASE_API_KEY production
# Enter the value when prompted
# Repeat for all variables
```

---

## 🔥 **Step 3: Update Firebase Authorized Domains**

1. **Go to Firebase Console:**
   - Open: https://console.firebase.google.com
   - Select your project

2. **Add Vercel Domain:**
   - Go to **Authentication** → **Settings**
   - Scroll to **Authorized domains**
   - Click **Add domain**
   - Add your Vercel URL (e.g., `ritual-wears.vercel.app`)
   - Click **Add**

3. **Add Custom Domain (when ready):**
   - Also add: `ritualwears.in`
   - And: `www.ritualwears.in`

---

## ✅ **Step 4: Verify Deployment**

After redeploying with environment variables:

1. **Visit your Vercel URL:**
   ```
   https://ritual-wears.vercel.app
   ```

2. **Check if it works:**
   - ✅ Homepage loads
   - ✅ Shop page shows products
   - ✅ Can add to cart
   - ✅ Can sign in/up
   - ✅ Admin dashboard works

3. **Check Browser Console:**
   - Press F12
   - Look for any Firebase errors
   - Should see no errors if env vars are correct

---

## 🌐 **Step 5: Add Custom Domain (ritualwears.in)**

### In Vercel Dashboard:

1. **Go to your project settings:**
   - Click **Settings** → **Domains**

2. **Add your domain:**
   - Click **Add**
   - Enter: `ritualwears.in`
   - Click **Add**

3. **Configure DNS:**
   Vercel will show you DNS records to add. Go to your domain registrar and add:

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

4. **Wait for DNS propagation:**
   - Usually takes 1-2 hours
   - Can take up to 48 hours
   - Check status in Vercel dashboard

5. **Add to Firebase Authorized Domains:**
   - Add `ritualwears.in` to Firebase
   - Add `www.ritualwears.in` to Firebase

---

## 🔍 **Troubleshooting**

### Site loads but shows errors:
- ❌ **Problem:** Environment variables not set
- ✅ **Solution:** Add all VITE_ variables in Vercel dashboard

### Firebase authentication fails:
- ❌ **Problem:** Domain not authorized in Firebase
- ✅ **Solution:** Add Vercel domain to Firebase authorized domains

### Images don't upload:
- ❌ **Problem:** Cloudinary variables missing
- ✅ **Solution:** Add VITE_CLOUDINARY_ variables

### Build fails:
- ❌ **Problem:** Dependencies or build errors
- ✅ **Solution:** Check build logs in Vercel dashboard

---

## 📝 **Quick Reference: All Environment Variables**

You need these 8 variables:

1. `VITE_FIREBASE_API_KEY`
2. `VITE_FIREBASE_AUTH_DOMAIN`
3. `VITE_FIREBASE_PROJECT_ID`
4. `VITE_FIREBASE_STORAGE_BUCKET`
5. `VITE_FIREBASE_MESSAGING_SENDER_ID`
6. `VITE_FIREBASE_APP_ID`
7. `VITE_CLOUDINARY_CLOUD_NAME`
8. `VITE_CLOUDINARY_UPLOAD_PRESET`

---

## 🎯 **Next Steps After Deployment**

1. ✅ Add environment variables
2. ✅ Redeploy with new variables
3. ✅ Update Firebase authorized domains
4. ✅ Test the live site
5. ✅ Add custom domain (ritualwears.in)
6. ✅ Configure DNS records
7. ✅ Wait for DNS propagation
8. ✅ Test custom domain
9. ✅ Share with the world! 🎉

---

## 📞 **Need Help?**

If you get stuck:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify all environment variables are set
4. Make sure Firebase domains are authorized
5. Wait for DNS propagation (for custom domain)

---

**Your site will be live at:**
- Vercel URL: `https://ritual-wears.vercel.app`
- Custom Domain: `https://ritualwears.in` (after DNS setup)

Good luck! 🚀
