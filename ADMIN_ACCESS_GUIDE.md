# 🔐 Admin Access Guide - Ritual Wears

## 🎯 How to Access Admin Dashboard

### Your Admin URL:
```
https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app/admin-login
```

Or when your custom domain is active:
```
https://ritualwears.in/admin-login
```

---

## 👤 Method 1: Create Admin Account (First Time)

### Step 1: Sign Up as Regular User

1. **Go to your site:**
   ```
   https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app
   ```

2. **Click on the user icon** (top right)

3. **Sign Up** with your email and password

4. **Verify your email** (check inbox/spam)

### Step 2: Make Yourself Admin in Firebase

1. **Go to Firebase Console:**
   ```
   https://console.firebase.google.com
   ```

2. **Select:** ritual-wears project

3. **Go to:** Firestore Database

4. **Create `admins` collection:**
   - Click **Start collection**
   - Collection ID: `admins`
   - Click **Next**

5. **Add your email as admin:**
   - Document ID: (auto-generate)
   - Field: `email` (type: string)
   - Value: `your-email@gmail.com` (the email you signed up with)
   - Field: `role` (type: string)
   - Value: `admin`
   - Field: `created_at` (type: timestamp)
   - Value: (current time)
   - Click **Save**

### Step 3: Access Admin Dashboard

1. **Go to admin login:**
   ```
   https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app/admin-login
   ```

2. **Sign in** with your email and password

3. **You're now an admin!** 🎉

---

## 🔑 Method 2: Use Existing Admin (If Already Set Up)

If you already have an admin account in Firebase:

1. Go to: `/admin-login`
2. Enter your admin email and password
3. Click **Sign In**

---

## 🛠️ Admin Dashboard Features

Once logged in, you can:

- ✅ **Add Products** - Upload images, set prices, categories
- ✅ **Edit Products** - Update existing products
- ✅ **Delete Products** - Remove products from store
- ✅ **View Orders** - See all customer orders
- ✅ **Manage Inventory** - Track stock levels
- ✅ **Update Categories** - Organize products

---

## 🔥 Update Firebase Authorized Domains (IMPORTANT!)

Before you can sign in, you MUST add your Vercel URL to Firebase:

1. **Go to Firebase Console:**
   ```
   https://console.firebase.google.com
   ```

2. **Select:** ritual-wears

3. **Go to:** Authentication → Settings

4. **Scroll to:** Authorized domains

5. **Click:** Add domain

6. **Add these domains:**
   - `ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app`
   - `ritualwears.in` (when DNS is ready)
   - `www.ritualwears.in` (when DNS is ready)

7. **Click:** Add

---

## 📱 Quick Admin Setup (Complete Steps)

### 1. Update Firebase Authorized Domains
```
✅ Add Vercel URL to Firebase authorized domains
```

### 2. Create Admin User
```
Option A: Sign up on site → Add email to Firestore admins collection
Option B: Use existing admin credentials
```

### 3. Access Admin Dashboard
```
URL: /admin-login
Email: your-admin-email@gmail.com
Password: your-password
```

---

## 🎯 Your Current URLs

| Type | URL |
|------|-----|
| **Main Site** | https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app |
| **Admin Login** | https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app/admin-login |
| **Shop** | https://ritual-q6e7f1mdg-karthikrevolution143-gmailcoms-projects.vercel.app/shop |
| **Custom Domain** | https://ritualwears.in (pending DNS) |

---

## 🔧 Troubleshooting

### "Unauthorized domain" error:
- ❌ **Problem:** Vercel URL not in Firebase authorized domains
- ✅ **Solution:** Add your Vercel URL to Firebase (see above)

### Can't sign in to admin:
- ❌ **Problem:** Email not in admins collection
- ✅ **Solution:** Add your email to Firestore `admins` collection

### "User not found" error:
- ❌ **Problem:** Haven't created user account yet
- ✅ **Solution:** Sign up first, then add to admins collection

### Admin page shows "Access Denied":
- ❌ **Problem:** Not in admins collection or wrong email
- ✅ **Solution:** Verify email in Firestore matches exactly

---

## 🎉 Quick Start (Recommended Path)

**Do this RIGHT NOW:**

1. **Update Firebase authorized domains** (2 minutes)
   - Add your Vercel URL to Firebase

2. **Visit your site and sign up** (1 minute)
   - Create account with your email

3. **Add yourself as admin in Firestore** (2 minutes)
   - Create `admins` collection
   - Add your email

4. **Access admin dashboard** (30 seconds)
   - Go to `/admin-login`
   - Sign in with your credentials

**Total time: ~5 minutes**

---

## 📞 Need Help?

If you get stuck:
1. Make sure Firebase authorized domains are updated
2. Verify your email is in the `admins` collection
3. Check browser console (F12) for errors
4. Try signing out and back in

---

**Your admin dashboard is ready! Just follow the steps above to access it.** 🚀
