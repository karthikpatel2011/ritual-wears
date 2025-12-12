// Script to add admin user to Firestore
// Run this with: node add-admin.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';

// Your Firebase config (from .env or hardcoded)
const firebaseConfig = {
    apiKey: "AIzaSyDMc-JVscoojLnV4Pzrps57Fy_cH500UbA",
    authDomain: "ritual-wears.firebaseapp.com",
    projectId: "ritual-wears",
    storageBucket: "ritual-wears.firebasestorage.app",
    messagingSenderId: "745942246656",
    appId: "1:745942246656:web:818e65c7a60f2dffd5ffe5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Admin email to add
const ADMIN_EMAIL = "karthikrevolution143@gmail.com"; // CHANGE THIS TO YOUR EMAIL

async function addAdmin() {
    try {
        console.log('🔍 Checking if admin already exists...');

        // Check if admin already exists
        const adminsRef = collection(db, 'admins');
        const q = query(adminsRef, where('email', '==', ADMIN_EMAIL));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            console.log('✅ Admin already exists!');
            console.log('Email:', ADMIN_EMAIL);
            return;
        }

        console.log('➕ Adding new admin...');

        // Add admin to Firestore
        const docRef = await addDoc(collection(db, 'admins'), {
            email: ADMIN_EMAIL,
            role: 'admin',
            created_at: serverTimestamp()
        });

        console.log('✅ Admin added successfully!');
        console.log('Document ID:', docRef.id);
        console.log('Email:', ADMIN_EMAIL);
        console.log('Role: admin');
        console.log('\n🎉 You can now login to the admin panel!');
        console.log('URL: https://www.ritualwears.in/admin-login');

    } catch (error) {
        console.error('❌ Error adding admin:', error);
        console.error('\nMake sure:');
        console.error('1. Firebase is properly configured');
        console.error('2. Firestore security rules allow writes');
        console.error('3. You have internet connection');
    }
}

// Run the script
addAdmin();
