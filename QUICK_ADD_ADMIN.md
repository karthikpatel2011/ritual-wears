# 🚀 Quick Admin Setup - Browser Console Method

## ⚡ **Easiest Way: Run in Browser Console**

### **Step 1: Open Your Website**
Go to: https://www.ritualwears.in/

### **Step 2: Open Browser Console**
- **Chrome/Edge:** Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
- **Firefox:** Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)

### **Step 3: Copy & Paste This Code**

```javascript
// Add Admin User - Run this in browser console
(async function() {
  try {
    console.log('🔍 Importing Firebase...');
    const { collection, addDoc, serverTimestamp, query, where, getDocs } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
    
    // Get db from your app
    const { db } = await import('./src/lib/firebase.js');
    
    // CHANGE THIS TO YOUR EMAIL
    const ADMIN_EMAIL = "karthikrevolution143@gmail.com";
    
    console.log('🔍 Checking if admin exists...');
    
    // Check if already exists
    const adminsRef = collection(db, 'admins');
    const q = query(adminsRef, where('email', '==', ADMIN_EMAIL));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      console.log('✅ Admin already exists!');
      return;
    }
    
    console.log('➕ Adding admin...');
    
    // Add admin
    await addDoc(collection(db, 'admins'), {
      email: ADMIN_EMAIL,
      role: 'admin',
      created_at: serverTimestamp()
    });
    
    console.log('✅ SUCCESS! Admin added!');
    console.log('Email:', ADMIN_EMAIL);
    console.log('You can now login at: /admin-login');
    
  } catch (error) {
    console.error('❌ Error:', error);
    console.log('\n💡 Alternative: Use the Node.js script instead');
    console.log('Run: node add-admin.js');
  }
})();
```

### **Step 4: Press Enter**

You should see:
```
✅ SUCCESS! Admin added!
Email: karthikrevolution143@gmail.com
You can now login at: /admin-login
```

---

## 🖥️ **Alternative: Node.js Script Method**

### **Step 1: Update Email in Script**

Open `add-admin.js` and change:
```javascript
const ADMIN_EMAIL = "karthikrevolution143@gmail.com"; // YOUR EMAIL HERE
```

### **Step 2: Run the Script**

```bash
cd /home/karthik/Documents/ritual
node add-admin.js
```

### **Expected Output:**
```
🔍 Checking if admin already exists...
➕ Adding new admin...
✅ Admin added successfully!
Document ID: abc123xyz
Email: karthikrevolution143@gmail.com
Role: admin

🎉 You can now login to the admin panel!
URL: https://www.ritualwears.in/admin-login
```

---

## 🔧 **If You Get Errors:**

### **Error: "Missing or insufficient permissions"**

Your Firestore rules might be blocking writes. Temporarily update rules:

1. Go to: https://console.firebase.google.com
2. Select: ritual-wears
3. Go to: Firestore Database → Rules
4. Add this rule temporarily:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Temporary rule to add admin
    match /admins/{document=**} {
      allow write: if true;  // TEMPORARY - REMOVE AFTER ADDING ADMIN
      allow read: if true;
    }
    
    // Your other rules...
  }
}
```

5. Click **Publish**
6. Run the script again
7. **IMPORTANT:** Change the rule back after adding admin:

```javascript
match /admins/{document=**} {
  allow read: if request.auth != null;
  allow write: if false;  // Only allow writes from Firebase Console
}
```

---

## ✅ **Verify Admin Was Added:**

### **Method 1: Firebase Console**
1. Go to: https://console.firebase.google.com
2. Select: ritual-wears
3. Go to: Firestore Database
4. Look for `admins` collection
5. You should see your email listed

### **Method 2: Try Logging In**
1. Go to: https://www.ritualwears.in/admin-login
2. Sign in with your email
3. If admin was added correctly, you'll access the dashboard
4. If not, you'll see: "Access denied"

---

## 🎯 **Quick Checklist:**

- [ ] Changed `ADMIN_EMAIL` in script to your actual email
- [ ] Ran the script (browser console or Node.js)
- [ ] Saw success message
- [ ] Verified in Firebase Console
- [ ] Tested login at /admin-login
- [ ] Successfully accessed admin dashboard

---

## 📞 **Still Having Issues?**

Try the manual method from `ADMIN_SECURITY_FIX.md`:
1. Go to Firebase Console
2. Manually create `admins` collection
3. Manually add document with your email
4. Use string for created_at instead of timestamp

---

**Choose whichever method works best for you!** 🚀
