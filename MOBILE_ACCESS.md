# Mobile Access & Testing Guide

## 🌐 Access Website from Mobile/Other Devices

### Your Network URLs:
- **Local (this computer):** http://localhost:8081/
- **Mobile/Other devices:** http://192.168.31.174:8081/

### How to Access from Mobile:

1. **Make sure your phone and computer are on the SAME WiFi network**

2. **On your mobile browser, go to:**
   ```
   http://192.168.31.174:8081/
   ```

3. **If it doesn't work:**
   - Check firewall settings
   - Make sure both devices are on same WiFi
   - Try turning off VPN if you have one

---

## 📱 Mobile-Optimized Pages

All pages are now mobile-responsive:

- ✅ **Home** - `/`
- ✅ **Shop** - `/shop`
- ✅ **Product Details** - `/product/:id`
- ✅ **Cart** - `/cart`
- ✅ **Checkout** - `/checkout`
- ✅ **Orders** - `/orders`
- ✅ **Contact** - `/contact`

---

## 🧪 Testing on Mobile

### Test these features:
1. **Navigation** - Hamburger menu works
2. **Product browsing** - Swipe through products
3. **Add to cart** - Touch-friendly buttons
4. **Checkout** - Form fills easily
5. **Sign in** - Auth modal works
6. **Orders** - View order history

---

## 🔥 Firewall Settings (if needed)

If you can't access from mobile:

**Windows:**
```bash
netsh advfirewall firewall add rule name="Vite Dev Server" dir=in action=allow protocol=TCP localport=8081
```

**Linux:**
```bash
sudo ufw allow 8081
```

**Mac:**
System Preferences → Security & Privacy → Firewall → Allow Vite

---

## 📲 QR Code Access

You can create a QR code for easy mobile access:
- Go to: https://www.qr-code-generator.com/
- Enter: `http://192.168.31.174:8081/`
- Scan with your phone camera

---

**Server is now running with --host flag for network access!** 🚀
