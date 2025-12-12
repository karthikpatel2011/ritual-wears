# 📸 How to Add Your Own Product Images

## Quick Guide

### Option 1: Using the Admin Dashboard (Recommended)

1. **Navigate to Admin Dashboard**
   - Go to: `http://192.168.31.174:8080/admin-login`
   - Sign in with your admin credentials

2. **Add Product with Image**
   - Click "Add New Product"
   - Fill in product details (name, price, category, etc.)
   - **Upload Image**: Use the image upload field to select your product photo
   - Click "Add Product"

3. **Your image will be:**
   - Automatically uploaded to Cloudinary (if configured)
   - Stored in Firebase Storage
   - Displayed on the shop page immediately

---

### Option 2: Replace Placeholder Images in Code

If you want to update the Hero section floating images:

**File:** `src/components/Hero.tsx`

**Find these lines (around line 14-45):**

```tsx
<img
  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop"
  alt="Ritual Wears Product"
  className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
  loading="lazy"
/>
```

**Replace with your image URLs:**

```tsx
<img
  src="/path/to/your/product-1.jpg"
  alt="Your Product Name"
  className="w-full h-full object-cover rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300"
  loading="lazy"
/>
```

---

### Option 3: Add Images to Public Folder

1. **Copy your images to:**
   ```
   /home/karthik/Documents/ritual/public/images/
   ```

2. **Create the images folder if it doesn't exist:**
   ```bash
   mkdir -p /home/karthik/Documents/ritual/public/images
   ```

3. **Reference them in your code:**
   ```tsx
   <img src="/images/your-product.jpg" alt="Product" />
   ```

---

## 📐 Image Requirements

### For Best Results:

| Type | Dimensions | Aspect Ratio | Format | Size |
|------|------------|--------------|--------|------|
| Product Cards | 800x1200px | 3:4 (Portrait) | JPG/PNG | < 500KB |
| Hero Images | 600x800px | 3:4 (Portrait) | JPG/PNG | < 300KB |
| Thumbnails | 400x600px | 3:4 (Portrait) | JPG/WebP | < 200KB |

### Image Optimization Tips:

1. **Use WebP format** for better compression (50% smaller than JPG)
2. **Compress images** before uploading (use TinyPNG or Squoosh)
3. **Maintain aspect ratio** of 3:4 for product images
4. **Use dark backgrounds** to match the site aesthetic
5. **High resolution** but optimized file size

---

## 🎨 Recommended Image Style

To match the Ritual Wears aesthetic:

- ✅ **Dark/Black backgrounds**
- ✅ **Centered product placement**
- ✅ **Good lighting** with dramatic shadows
- ✅ **Red/Gold accent lighting** (optional but matches theme)
- ✅ **Clean, minimal composition**
- ✅ **High contrast**

---

## 🔧 Using Cloudinary (Current Setup)

Your site is configured to use Cloudinary for image hosting.

### Upload via Admin Dashboard:
1. Go to Admin Dashboard
2. Click "Add Product"
3. Use the image upload field
4. Image automatically uploads to Cloudinary
5. URL is saved in Firebase

### Manual Cloudinary Upload:
1. Go to: https://cloudinary.com
2. Sign in to your account
3. Upload images to your media library
4. Copy the image URL
5. Use in your product data

---

## 📱 Mobile Image Optimization

For mobile users, images are automatically:
- ✅ Lazy loaded (only load when visible)
- ✅ Responsive (adapt to screen size)
- ✅ Optimized (WebP format when supported)

**No extra work needed!** The code handles this automatically.

---

## 🖼️ Generated Product Images

I've created 4 sample product images for you:

1. **Trishul Tee** - Black t-shirt with glowing red Trishul symbol
2. **Mythology Hoodie** - Black hoodie with ancient symbols
3. **Serpent Oversized Tee** - Oversized tee with serpent and fire
4. **Ritual Jacket** - Black jacket with golden symbols

These are saved in your artifacts and can be used as placeholders or inspiration.

---

## 🚀 Quick Start: Add Your First Product

### Step-by-Step:

1. **Prepare your image:**
   - Resize to 800x1200px
   - Compress to < 500KB
   - Save as JPG or PNG

2. **Go to Admin Dashboard:**
   ```
   http://192.168.31.174:8080/admin-login
   ```

3. **Add Product:**
   - Name: "Your Product Name"
   - Price: 1999 (in rupees)
   - Category: Select from dropdown
   - Tag: "NEW" or "LIMITED" (optional)
   - Image: Upload your prepared image
   - Description: Write product details

4. **Click "Add Product"**

5. **View on Shop Page:**
   ```
   http://192.168.31.174:8080/shop
   ```

---

## 🎯 Pro Tips

### For Hero Section:
- Use **4 different product images** for the floating effect
- Images should have **transparent or dark backgrounds**
- **Portrait orientation** works best (3:4 ratio)

### For Product Cards:
- **Consistent lighting** across all products
- **Same background color** for professional look
- **Center the product** in the frame
- **Show the full product** (don't crop important parts)

### For Mobile:
- Images are **automatically optimized**
- **Lazy loading** improves performance
- **Responsive sizing** handled by CSS
- No need for separate mobile images

---

## ❓ Troubleshooting

### Image Not Showing?
1. Check the file path is correct
2. Verify image exists in public folder
3. Clear browser cache (Ctrl+Shift+R)
4. Check browser console for errors

### Image Too Large?
1. Compress using TinyPNG.com
2. Resize to recommended dimensions
3. Convert to WebP format
4. Use Cloudinary auto-optimization

### Wrong Aspect Ratio?
1. Crop to 3:4 ratio (e.g., 800x1200)
2. Use CSS `object-fit: cover` (already applied)
3. Don't stretch - maintain proportions

---

## 📞 Need Help?

If you need help adding images:
1. Check the Admin Dashboard tutorial
2. Review the Firebase setup guide
3. Check Cloudinary documentation
4. Test with the generated sample images first

---

**Remember:** The site is already set up to handle images beautifully. Just upload through the Admin Dashboard and everything else is automatic! 🎉
