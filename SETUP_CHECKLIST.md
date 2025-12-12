# 🔥 Firebase & Cloudinary Setup Checklist

## ✅ Completed Steps:

- [x] Firebase project created: `ritual-wears`
- [x] Web app registered
- [x] Firebase credentials added to `.env`
- [x] Cloudinary account created
- [x] Cloudinary credentials added to `.env`

---

## 🚀 Remaining Steps (Do These Now):

### 1. Enable Firebase Authentication (5 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your **ritual-wears** project
3. Click **Build** → **Authentication** in the left sidebar
4. Click **Get started**
5. Click on **Email/Password** provider
6. Toggle **Enable** to ON
7. Click **Save**

✅ **Done? Check this box when complete**

---

### 2. Create Firestore Database (3 minutes)

1. In Firebase Console, click **Build** → **Firestore Database**
2. Click **Create database**
3. Select **Start in production mode**
4. Click **Next**
5. Choose your location (select closest to you, e.g., `asia-south1` for India)
6. Click **Enable**
7. Wait for database to be created (~1 minute)

✅ **Done? Check this box when complete**

---

### 3. Set Firestore Security Rules (2 minutes)

1. In **Firestore Database**, go to the **Rules** tab
2. You'll see default rules - **replace them completely** with:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Products Collection
    match /products/{productId} {
      // Anyone can read products (for the shop)
      allow read: if true;
      
      // Only authenticated users can create, update, or delete products
      allow create, update, delete: if request.auth != null;
    }
    
    // Optional: Add more collections as needed
    // Example: Orders collection (if you add it later)
    match /orders/{orderId} {
      allow read, write: if request.auth != null;
    }
    
    // Optional: User profiles
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**

✅ **Done? Check this box when complete**

---

### 4. Create Your Admin User (2 minutes)

1. In Firebase Console, go to **Authentication** → **Users** tab
2. Click **Add user**
3. Enter your admin email (e.g., `admin@ritualwears.com`)
4. Enter a strong password (save it somewhere safe!)
5. Click **Add user**

**Save these credentials:**
- Email: ________________
- Password: ________________

✅ **Done? Check this box when complete**

---

### 5. Create Cloudinary Upload Preset (3 minutes)

1. Go to [Cloudinary Console](https://console.cloudinary.com/)
2. Click **Settings** (gear icon) → **Upload**
3. Scroll down to **"Upload presets"**
4. Click **"Add upload preset"**
5. Configure:
   - **Preset name**: `ritual-wears-products`
   - **Signing mode**: **Unsigned** ⚠️ (VERY IMPORTANT!)
   - **Folder**: `ritual-wears/products`
   - **Use filename**: Toggle ON
   - **Unique filename**: Toggle ON
   - **Overwrite**: Toggle OFF
6. Click **Save**

✅ **Done? Check this box when complete**

---

## 🎉 Test Your Setup (5 minutes)

### Test 1: Admin Login
1. Open browser to `http://localhost:8080/admin/login`
2. Click **Sign In** tab
3. Enter the email and password you created in Step 4
4. Click **Sign In**
5. You should be redirected to the admin dashboard!

**Result:** ✅ Success / ❌ Failed

---

### Test 2: Add a Product
1. In the admin dashboard, click **Add Product**
2. Fill in the form:
   - **Name**: Test Product
   - **Price**: 999
   - **Category**: Tees
   - **Tag**: New Drop
3. Click **Upload Image** and select any image
4. Wait for upload (you'll see a spinner)
5. Image should appear in preview
6. Click **Add Product**

**Result:** ✅ Success / ❌ Failed

---

### Test 3: View Product on Shop
1. Navigate to `http://localhost:8080/shop`
2. You should see your test product!
3. Image should load from Cloudinary

**Result:** ✅ Success / ❌ Failed

---

## 🐛 Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure `.env` file exists in project root
- Restart dev server: Stop (Ctrl+C) and run `npm run dev`

### "Firebase: Error (auth/invalid-email)"
- Check that Email/Password is enabled in Firebase Console
- Verify email format is correct

### "Upload failed" (Cloudinary)
- Verify upload preset is set to **"Unsigned"**
- Check cloud name in `.env` is correct: `dk1ipdswb`
- Make sure preset name is exactly: `ritual-wears-products`

### Products not showing
- Check Firebase Console → Firestore Database
- Look for `products` collection
- Verify security rules are published

---

## 📊 Your Configuration:

**Firebase:**
- Project: `ritual-wears`
- Auth: Email/Password
- Database: Firestore
- Region: (your selected region)

**Cloudinary:**
- Cloud Name: `dk1ipdswb`
- Upload Preset: `ritual-wears-products`
- Folder: `ritual-wears/products`

---

## ✅ All Done?

Once all checkboxes are checked and tests pass:

🎉 **Your Ritual Wears admin panel is fully operational!**

You can now:
- ✅ Sign in to admin panel
- ✅ Add/edit/delete products
- ✅ Upload product images
- ✅ View products on shop page
- ✅ All data persists in Firebase
- ✅ Images stored in Cloudinary

---

## 📚 Quick Reference:

**Admin Login:** `http://localhost:8080/admin/login`  
**Admin Dashboard:** `http://localhost:8080/admin/dashboard`  
**Shop Page:** `http://localhost:8080/shop`  
**Home Page:** `http://localhost:8080/`  

**Firebase Console:** https://console.firebase.google.com/  
**Cloudinary Console:** https://console.cloudinary.com/  

---

**Need help?** Check the detailed guides:
- `FIREBASE_SETUP.md` - Complete Firebase guide
- `CLOUDINARY_SETUP.md` - Complete Cloudinary guide
- `firestore.rules` - Security rules reference

---

**Total Setup Time:** ~20 minutes  
**Status:** Ready to launch! 🚀
