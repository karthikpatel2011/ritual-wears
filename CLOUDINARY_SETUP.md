# Cloudinary Setup Guide

Cloudinary is a cloud-based image and video management service. We'll use it for storing product images.

## Why Cloudinary?

✅ **Free tier**: 25GB storage, 25GB bandwidth/month  
✅ **Automatic optimization**: Images are automatically optimized  
✅ **CDN delivery**: Fast image loading worldwide  
✅ **Easy uploads**: Simple API, no complex setup  
✅ **Image transformations**: Resize, crop, format conversion on-the-fly  
✅ **Better than Firebase Storage**: More features, easier to use  

---

## Step 1: Create Cloudinary Account

1. Go to [https://cloudinary.com/users/register/free](https://cloudinary.com/users/register/free)
2. Sign up with your email (or use Google/GitHub)
3. Verify your email
4. You'll be redirected to your dashboard

---

## Step 2: Get Your Cloud Name

1. On your Cloudinary dashboard, you'll see **"Cloud name"** at the top
2. Copy this value (e.g., `dxyz123abc`)
3. Save it - you'll need it for the `.env` file

---

## Step 3: Create Upload Preset

An upload preset defines how images are uploaded and stored.

### Create the Preset:

1. In Cloudinary dashboard, go to **Settings** (gear icon) → **Upload**
2. Scroll down to **"Upload presets"**
3. Click **"Add upload preset"**
4. Configure the preset:
   - **Preset name**: `ritual-wears-products`
   - **Signing mode**: **Unsigned** (important!)
   - **Folder**: `ritual-wears/products`
   - **Use filename**: Toggle ON
   - **Unique filename**: Toggle ON
   - **Overwrite**: Toggle OFF
5. Click **Save**

### Copy the Preset Name:

After saving, you'll see your preset in the list. Copy the **preset name** (e.g., `ritual-wears-products`)

---

## Step 4: Update Your .env File

Add these lines to your `.env` file:

```env
# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
VITE_CLOUDINARY_UPLOAD_PRESET=ritual-wears-products
```

**Replace `your_cloud_name_here` with your actual cloud name from Step 2!**

---

## Step 5: Test Image Upload

1. Restart your dev server (if it's running)
2. Go to `http://localhost:8080/admin/login`
3. Sign in to your admin panel
4. Click **"Add Product"**
5. Click **"Upload Image"** button
6. Select an image from your computer
7. Wait for upload (you'll see a loading spinner)
8. Image should appear in the preview!

---

## How It Works

### Upload Flow:
1. User selects image in admin panel
2. Image is uploaded directly to Cloudinary (client-side)
3. Cloudinary returns a secure URL
4. URL is saved to Firestore with the product data
5. Images are served from Cloudinary CDN (fast!)

### Image Optimization:
- Cloudinary automatically optimizes images
- Converts to WebP format for modern browsers
- Compresses without quality loss
- Serves from nearest CDN location

---

## Cloudinary Dashboard Features

### View Uploaded Images:
1. Go to **Media Library** in Cloudinary dashboard
2. Navigate to `ritual-wears/products` folder
3. See all uploaded product images

### Image Transformations:
Cloudinary URLs support transformations. For example:

```
Original:
https://res.cloudinary.com/demo/image/upload/sample.jpg

Resized to 400px width:
https://res.cloudinary.com/demo/image/upload/w_400/sample.jpg

Optimized quality:
https://res.cloudinary.com/demo/image/upload/w_400,q_auto/sample.jpg
```

Our app automatically applies optimizations!

---

## Troubleshooting

### "Upload failed" error
- Check that your cloud name is correct in `.env`
- Verify the upload preset is set to **"Unsigned"**
- Make sure you restarted the dev server after creating `.env`

### Images not showing
- Check browser console for errors
- Verify the Cloudinary URL is valid
- Check that the image was actually uploaded (Media Library)

### "Invalid upload preset" error
- Make sure the preset name matches exactly
- Verify the preset is set to **"Unsigned"**
- Check for typos in `.env` file

---

## Free Tier Limits

Cloudinary free tier includes:
- **25 GB** storage
- **25 GB** bandwidth per month
- **Unlimited** transformations
- **Unlimited** uploads

This is more than enough for most small to medium e-commerce sites!

---

## Security Best Practices

1. **Use unsigned presets** for client-side uploads
2. **Set folder restrictions** in upload preset
3. **Monitor usage** in Cloudinary dashboard
4. **Enable moderation** if needed (manual approval)
5. **Set file size limits** in upload preset (optional)

---

## Alternative: Manual URL Input

Don't want to use Cloudinary? You can still:
- Paste image URLs from any source
- Use images from your own server
- Use placeholder services like Unsplash

The ImageUpload component supports both upload and URL input!

---

## Next Steps

- Upload product images through admin panel
- Images are automatically optimized
- Fast loading on shop pages
- Images stored safely in Cloudinary

---

**You're all set!** 🎉 Your image uploads are now powered by Cloudinary!
