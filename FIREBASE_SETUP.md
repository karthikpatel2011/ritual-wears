# Firebase Setup Guide for Ritual Wears

This guide will help you set up Firebase for your Ritual Wears admin panel.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **"ritual-wears"** (or your preferred name)
4. Click **Continue**
5. Disable Google Analytics (optional) or configure it
6. Click **Create project**
7. Wait for the project to be created, then click **Continue**

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`) to add a web app
2. Enter app nickname: **"Ritual Wears Admin"**
3. **Do NOT** check "Also set up Firebase Hosting" (we're using Vite)
4. Click **Register app**
5. You'll see your Firebase configuration object - **keep this page open**

## Step 3: Get Your Firebase Configuration

Copy the configuration values from the Firebase Console. You'll see something like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "ritual-wears.firebaseapp.com",
  projectId: "ritual-wears",
  storageBucket: "ritual-wears.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Step 4: Create Environment File

1. In your project root (`/home/karthik/Documents/ritual/`), create a file named `.env`
2. Copy the contents from `.env.example` and fill in your Firebase values:

```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=ritual-wears.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ritual-wears
VITE_FIREBASE_STORAGE_BUCKET=ritual-wears.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

**Important:** Replace the values above with your actual Firebase configuration values!

## Step 5: Enable Firebase Authentication

1. In Firebase Console, go to **Build** > **Authentication**
2. Click **Get started**
3. Click on **Email/Password** under "Sign-in providers"
4. Toggle **Enable** to ON
5. Click **Save**

## Step 6: Create Firestore Database

1. In Firebase Console, go to **Build** > **Firestore Database**
2. Click **Create database**
3. Select **Start in production mode** (we'll set up rules next)
4. Click **Next**
5. Choose your Cloud Firestore location (choose closest to your users)
6. Click **Enable**

## Step 7: Set Up Firestore Security Rules

1. In Firestore Database, go to the **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products collection - read by anyone, write only by authenticated users
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## Step 8: Create Your First Admin User

1. In Firebase Console, go to **Build** > **Authentication** > **Users** tab
2. Click **Add user**
3. Enter email: `admin@ritualwears.com` (or your preferred email)
4. Enter password: Create a strong password
5. Click **Add user**

**Save these credentials - you'll use them to log in to your admin panel!**

## Step 9: Restart Your Development Server

After creating the `.env` file, restart your dev server:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Step 10: Test Your Setup

1. Navigate to `http://localhost:8080/admin/login`
2. Click the **Sign Up** tab (if you want to create a new account)
   - OR use the **Sign In** tab with the credentials you created in Step 8
3. Enter your email and password
4. Click **Sign In** or **Create Account**
5. You should be redirected to the admin dashboard!

## Firestore Database Structure

Your products will be stored in Firestore with this structure:

```
products (collection)
  └── {productId} (document)
      ├── name: string
      ├── price: number
      ├── image: string
      ├── category: string ("tees" | "hoodies" | "jackets" | "accessories")
      ├── tag: string (optional)
      ├── description: string (optional)
      ├── in_stock: boolean
      ├── created_at: string (ISO timestamp)
      └── updated_at: string (ISO timestamp)
```

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure you created the `.env` file in the project root
- Verify all environment variables start with `VITE_`
- Restart your dev server after creating/modifying `.env`

### "Firebase: Error (auth/invalid-email)"
- Check that you enabled Email/Password authentication in Firebase Console
- Verify the email format is correct

### "Missing or insufficient permissions"
- Check your Firestore security rules
- Make sure you're signed in as an authenticated user

### Products not showing up
- Check Firebase Console > Firestore Database to see if products are being created
- Check browser console for any errors
- Verify your Firestore security rules allow reading products

## Security Best Practices

1. **Never commit `.env` file to Git** - it's already in `.gitignore`
2. **Use strong passwords** for admin accounts
3. **Limit admin access** - only create accounts for trusted users
4. **Monitor Firebase Console** - check Authentication and Firestore tabs regularly
5. **Set up billing alerts** in Firebase to avoid unexpected charges

## Next Steps

- Add more admin users in Firebase Console > Authentication
- Customize Firestore security rules for your needs
- Set up Firebase Storage for product image uploads (optional)
- Configure Firebase Hosting for deployment (optional)

## Support

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

---

**You're all set!** 🎉 Your Ritual Wears admin panel is now powered by Firebase!
