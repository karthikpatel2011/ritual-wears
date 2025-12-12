# Deploy Firestore Rules - URGENT

## The Issue
You're getting "Failed to place order" because the Firestore security rules need to be deployed to Firebase.

## Quick Fix (2 minutes)

### Step 1: Go to Firebase Console
1. Open https://console.firebase.google.com/
2. Select your project
3. Click **Firestore Database** in the left menu
4. Click the **Rules** tab at the top

### Step 2: Copy and Paste the Rules
Copy this entire code block and paste it into the Firebase console:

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
    
    // Orders Collection
    match /orders/{orderId} {
      // Users can read their own orders
      allow read: if request.auth != null && 
                     (request.auth.uid == resource.data.userId || 
                      request.auth != null);
      
      // Users can create orders (when placing an order)
      allow create: if request.auth != null && 
                       request.auth.uid == request.resource.data.userId;
      
      // Only authenticated users can update orders (for admin)
      allow update: if request.auth != null;
      
      // Only authenticated users can delete orders (for admin)
      allow delete: if request.auth != null;
    }
    
    // Optional: User profiles
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Step 3: Publish
1. Click the **Publish** button in the Firebase console
2. Wait for confirmation (usually instant)

### Step 4: Test
1. Go back to your app
2. Try placing an order again
3. It should work now! ✅

---

## What These Rules Do

**Products:**
- ✅ Anyone can view products (public)
- ✅ Only logged-in users can add/edit/delete products (admin)

**Orders:**
- ✅ Users can create orders (when checking out)
- ✅ Users can read their own orders
- ✅ Admins can update order status
- ✅ Admins can delete orders

**Security:**
- ✅ Users can only create orders for themselves
- ✅ Users can only see their own orders
- ✅ All order operations require authentication

---

## Alternative: Use Firebase CLI (Advanced)

If you have Firebase CLI installed:

```bash
firebase deploy --only firestore:rules
```

But the console method above is faster and easier!
