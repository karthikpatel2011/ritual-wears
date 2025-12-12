# Fix Firebase Unauthorized Domain Error

## The Problem
Firebase is blocking authentication because `localhost:8080` is not in the authorized domains list.

## Quick Fix (2 minutes)

### Step 1: Go to Firebase Console
1. Open https://console.firebase.google.com/
2. Select your **ritual-wears** project
3. Click **Authentication** in the left menu
4. Click the **Settings** tab at the top
5. Scroll down to **Authorized domains**

### Step 2: Add Your Domain
Click **Add domain** and add:
```
localhost
```

If you also want to test from network:
```
192.168.31.174
```

### Step 3: Save
Click **Add** or **Save**

### Step 4: Test
Try signing in again - it should work now!

---

## What This Does
- ✅ Allows Google Sign-In from localhost
- ✅ Allows authentication from your local development server
- ✅ Enables all Firebase auth features

---

**After adding the domain, refresh your app and try signing in again!**
