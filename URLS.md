# 🚀 Ritual Wears - Complete URL Guide

## 📱 **Application URLs**

### **Main Application**
- **Local:** http://localhost:8080/
- **Network:** http://192.168.31.174:8080/

---

## 🛍️ **Customer URLs**

### **Homepage**
```
http://localhost:8080/
```
- Hero section with glowing effects
- Latest products showcase
- Brand story

### **Shop Page**
```
http://localhost:8080/shop
```
- Browse all products
- Filter by category
- Add to cart

### **Product Detail**
```
http://localhost:8080/product/{productId}
```
Example: `http://localhost:8080/product/abc123`
- View product details
- Select size
- Add to cart or buy now

### **Shopping Cart**
```
http://localhost:8080/cart
```
- View cart items
- Update quantities
- Remove items
- Proceed to checkout

### **Checkout**
```
http://localhost:8080/checkout
```
- Authentication required
- Enter shipping address
- Enter mobile number
- Place order

### **My Orders** ⭐ NEW!
```
http://localhost:8080/orders
```
- View order history
- Track order status
- See shipping details
- **Accessible from header navigation**

---

## 👨‍💼 **Admin URLs**

### **Admin Login**
```
http://localhost:8080/admin/login
```
**Credentials:**
- Email: `admin@ritual.com` (or your admin email)
- Password: Your admin password

### **Admin Dashboard** ⭐ UPDATED!
```
http://localhost:8080/admin/dashboard
```

**Two Tabs:**

#### **1. Products Tab**
- View all products
- Add new products
- Edit existing products
- Delete products
- Upload product images (Cloudinary)
- Manage stock status

#### **2. Orders Tab** ⭐ NEW!
- View all customer orders
- See order statistics (Total, Pending, Processing, Delivered)
- Update order status (Pending → Processing → Shipped → Delivered)
- View customer details (name, email, phone)
- View shipping addresses
- See order items and quantities

---

## 🔗 **Quick Access Links**

### **Customer Flow:**
1. Homepage: http://localhost:8080/
2. Shop: http://localhost:8080/shop
3. Cart: http://localhost:8080/cart
4. Checkout: http://localhost:8080/checkout
5. Orders: http://localhost:8080/orders ⭐

### **Admin Flow:**
1. Login: http://localhost:8080/admin/login
2. Dashboard: http://localhost:8080/admin/dashboard
3. Products Tab: Manage products
4. Orders Tab: Manage orders ⭐

---

## 📋 **Header Navigation**

The header now includes:
- **Home** (Logo click)
- **Shop**
- **Orders** ⭐ NEW!
- **Story** (scroll to story section)
- **Contact** (scroll to footer)
- **Cart** (with item count badge)

---

## 🔥 **Firebase Console**

### **Project Dashboard**
```
https://console.firebase.google.com/project/ritual-wears/overview
```

### **Firestore Database**
```
https://console.firebase.google.com/project/ritual-wears/firestore
```
- View products collection
- View orders collection ⭐
- View users collection

### **Authentication**
```
https://console.firebase.google.com/project/ritual-wears/authentication
```
- View registered users
- Manage authentication methods

### **Firestore Rules**
```
https://console.firebase.google.com/project/ritual-wears/firestore/rules
```
- View/edit security rules
- Deploy rules

---

## 🎯 **Testing the Complete Flow**

### **Customer Journey:**
```
1. http://localhost:8080/                    → Browse homepage
2. http://localhost:8080/shop                → View products
3. Click product                             → View details
4. Add to cart                               → Cart updated
5. http://localhost:8080/cart                → Review cart
6. Proceed to Checkout                       → Go to checkout
7. Sign in (Google/Email)                    → Authenticate
8. Fill shipping details + mobile            → Enter info
9. Place Order                               → Order created ✅
10. http://localhost:8080/orders             → View order! ⭐
```

### **Admin Journey:**
```
1. http://localhost:8080/admin/login         → Sign in
2. http://localhost:8080/admin/dashboard     → Dashboard
3. Click "Products" tab                      → Manage products
4. Click "Orders" tab                        → View orders ⭐
5. Select order status dropdown              → Update status
6. Save changes                              → Status updated ✅
```

---

## 📱 **Mobile Access**

Access from other devices on the same network:
```
http://192.168.31.174:8080/
```

All routes work the same:
- http://192.168.31.174:8080/shop
- http://192.168.31.174:8080/cart
- http://192.168.31.174:8080/orders
- http://192.168.31.174:8080/admin/dashboard

---

## ⚡ **Server Commands**

**Start server:**
```bash
npm run dev
```

**Stop server:**
```
Ctrl + C
```

**Current Status:**
✅ Server running on http://localhost:8080/

---

## 🎉 **What's New in This Version**

✅ **Orders page** - Users can view order history
✅ **Orders in header** - Quick access from navigation
✅ **Admin orders tab** - Manage all customer orders
✅ **Order status updates** - Admin can update order status
✅ **Customer details** - View customer info in admin panel
✅ **Firestore rules deployed** - Orders can be created ✅

---

**Everything is ready! Start testing at http://localhost:8080/** 🚀
