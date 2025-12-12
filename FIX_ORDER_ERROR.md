# Fix "Failed to place order" Error - Complete Guide

## Current Status
The order placement is failing. Let's diagnose and fix it step by step.

## Step 1: Check Browser Console

Open your browser's Developer Tools (F12) and look at the Console tab when you try to place an order.

You should see logs like:
```
Creating order with user: <user-id>
```

If you see an error, note the exact error message.

---

## Step 2: Common Issues & Fixes

### Issue A: "Please sign in to place an order"
**Cause:** User is not logged in
**Fix:** 
1. Click the "Account" button in header
2. Sign in with Google or Email
3. Try placing order again

### Issue B: Firebase Permission Denied
**Error:** `FirebaseError: Missing or insufficient permissions`

**Fix - Update Firestore Rules:**

1. Go to https://console.firebase.google.com/project/ritual-wears/firestore/rules

2. Replace ALL rules with this:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Products Collection
    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    
    // Orders Collection - SIMPLIFIED FOR TESTING
    match /orders/{orderId} {
      // Allow authenticated users to read and write
      allow read, write: if request.auth != null;
    }
    
    // User profiles
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**

4. Try placing order again

### Issue C: Unauthorized Domain
**Error:** `auth/unauthorized-domain`

**Fix:**
1. Go to https://console.firebase.google.com/project/ritual-wears/authentication/settings
2. Scroll to "Authorized domains"
3. Click "Add domain"
4. Add: `localhost`
5. Click Save
6. Refresh your app

### Issue D: User UID is undefined
**Error in console:** `Creating order with user: undefined`

**Fix:**
1. Sign out completely
2. Clear browser cache (Ctrl+Shift+Delete)
3. Refresh page
4. Sign in again
5. Try placing order

---

## Step 3: Test with Console Logs

The updated code now shows detailed logs. When you try to place an order, you should see:

**Success:**
```
Creating order with user: abc123xyz
Order created successfully: order_id_here
```

**Failure:**
```
Creating order with user: abc123xyz
Error placing order: [error details]
Error details: [specific error message]
```

---

## Step 4: Manual Firestore Test

Let's verify Firestore is working:

1. Go to https://console.firebase.google.com/project/ritual-wears/firestore/data

2. Check if you have these collections:
   - `products` ✓
   - `orders` (might be empty)

3. Try to manually add a test order:
   - Click "Start collection"
   - Collection ID: `orders`
   - Document ID: Auto-ID
   - Add fields:
     - `userId` (string): "test123"
     - `userEmail` (string): "test@test.com"
     - `totalAmount` (number): 1000
     - `status` (string): "pending"
     - `createdAt` (string): "2025-12-08"
   - Click Save

4. If this works, the issue is with the app code
5. If this fails, the issue is with Firestore permissions

---

## Step 5: Quick Fix - Simplified Rules

If nothing else works, use these VERY PERMISSIVE rules (for testing only):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**⚠️ WARNING:** These rules allow any authenticated user to read/write everything. Only use for testing!

---

## Step 6: Check the Error Message

After the update, the error message will be more specific. Try placing an order and tell me the EXACT error message you see in:

1. **Toast notification** (red popup)
2. **Browser console** (F12 → Console tab)

The error will now show something like:
- "Please sign in to place an order"
- "Your cart is empty"
- "Failed to place order: [specific Firebase error]"

---

## Next Steps

1. **Try placing an order now**
2. **Check browser console (F12)**
3. **Note the exact error message**
4. **Try the fixes above based on the error**

If it still doesn't work, share the exact error message from the console!
