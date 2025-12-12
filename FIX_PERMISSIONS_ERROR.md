# 🔴 FIREBASE SETUP REQUIRED!

## The Error You're Seeing:

**"Missing or insufficient permissions"**

This error means Firebase Firestore is blocking your request because:

### ❌ **Problem 1: Firestore Database Not Created**
You haven't created the Firestore database yet in Firebase Console.

### ❌ **Problem 2: Security Rules Not Set**
Even if the database exists, the default rules block all writes.

### ❌ **Problem 3: Not Authenticated**
You're not signed in as an admin user.

---

## 🚀 QUICK FIX (Follow These Steps NOW):

### Step 1: Create Firestore Database (3 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your **ritual-wears** project
3. Click **Build** → **Firestore Database** in left sidebar
4. Click **Create database**
5. Select **Start in production mode**
6. Click **Next**
7. Choose location: **asia-south1** (closest to India)
8. Click **Enable**
9. Wait ~1 minute for database to be created

---

### Step 2: Set Security Rules (2 minutes)

1. In **Firestore Database**, click the **Rules** tab at the top
2. You'll see this default rule:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;  // ← This blocks everything!
    }
  }
}
```

3. **DELETE ALL** and replace with this:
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
  }
}
```

4. Click **Publish** button
5. You should see "Rules published successfully"

---

### Step 3: Enable Email/Password Authentication (2 minutes)

1. In Firebase Console, click **Build** → **Authentication**
2. Click **Get started**
3. Click on **Email/Password** under "Sign-in providers"
4. Toggle **Enable** to ON
5. Click **Save**

---

### Step 4: Create Your Admin User (1 minute)

1. Still in **Authentication**, click the **Users** tab
2. Click **Add user** button
3. Enter:
   - **Email**: `admin@ritualwears.com` (or your email)
   - **Password**: Create a strong password (save it!)
4. Click **Add user**

**SAVE THESE CREDENTIALS:**
- Email: ________________
- Password: ________________

---

### Step 5: Test It!

1. Go to `http://localhost:8080/admin/login`
2. Click **Sign In** tab
3. Enter the email and password you just created
4. Click **Sign In**
5. You should be redirected to the dashboard
6. Try adding a product again!

---

## 🎯 Why This Error Happened:

Firebase has **3 layers of security**:

1. **Authentication** - Who you are (Email/Password)
2. **Firestore Rules** - What you can do (Read/Write permissions)
3. **Database** - Where data is stored

You configured the **connection** (`.env` file) but didn't set up the **security** yet!

---

## ⏱️ Total Time: ~8 minutes

Follow the steps above in order. Don't skip any!

---

## 🐛 Still Getting Errors?

### Error: "Missing or insufficient permissions"
- ✅ Check: Did you publish the Firestore rules?
- ✅ Check: Are you signed in to the admin panel?
- ✅ Check: Did you enable Email/Password authentication?

### Error: "Firebase: Error (auth/invalid-email)"
- ✅ Check: Did you enable Email/Password in Authentication?
- ✅ Check: Is your email format correct?

### Error: "Firebase: Error (auth/user-not-found)"
- ✅ Check: Did you create the admin user?
- ✅ Check: Are you using the correct email?

---

## 📸 Visual Guide:

### Firestore Rules Should Look Like This:
```
Rules tab → Copy the rules above → Publish
```

### Authentication Should Show:
```
Email/Password: Enabled ✅
Users: 1 user (your admin account)
```

---

## ✅ After Setup:

Once you complete all 5 steps:
1. Sign in to admin panel
2. Add products - **NO MORE ERRORS!** ✅
3. Upload images to Cloudinary
4. Products appear on website instantly!

---

**DO THESE STEPS NOW!** ⏰

The setup takes less than 10 minutes and you'll be able to add products immediately!
