# 3D Parallax Hero Setup Guide

## What You Have Now

A **3D parallax hero section** that:
- ✅ Tracks mouse movement
- ✅ Moves images in 3D space
- ✅ Creates depth with multiple layers
- ✅ Rotates images based on mouse position
- ✅ Smooth animations

---

## How to Add YOUR Product Images

### Step 1: Prepare Your Images

You need **3-4 product images**:
1. **Background image** - Full body shot or wide angle
2. **Middle layer** - Front view of hoodie/tshirt
3. **Left layer** - Side angle or different product
4. **Right layer** - Back view or another product

**Recommended specs:**
- Format: JPG or PNG
- Size: 500-800px width
- Aspect ratio: 3:4 (portrait)
- File size: Under 500KB each

---

### Step 2: Add Images to Your Project

**Option A: Use Public Folder**

1. Put images in `/public/images/`:
   ```
   /public/images/hero-bg.jpg
   /public/images/hero-front.jpg
   /public/images/hero-left.jpg
   /public/images/hero-right.jpg
   ```

2. Update `Hero.tsx` image sources:
   ```tsx
   // Background Layer
   <img src="/images/hero-bg.jpg" ... />
   
   // Middle Layer
   <img src="/images/hero-front.jpg" ... />
   
   // Left Layer
   <img src="/images/hero-left.jpg" ... />
   
   // Right Layer
   <img src="/images/hero-right.jpg" ... />
   ```

**Option B: Use Cloudinary (Recommended)**

1. Upload images to Cloudinary
2. Get the URLs
3. Replace in `Hero.tsx`:
   ```tsx
   <img src="https://res.cloudinary.com/YOUR_CLOUD/image/upload/v1234/hero-bg.jpg" ... />
   ```

---

### Step 3: Customize the Effect

In `Hero.tsx`, you can adjust:

**Movement Speed:**
```tsx
// Slower movement
mousePosition.x * 20  // instead of * 30

// Faster movement
mousePosition.x * 60  // instead of * 30
```

**Rotation Amount:**
```tsx
// Less rotation
rotateY(${mousePosition.x * 3}deg)  // instead of * 5

// More rotation
rotateY(${mousePosition.x * 10}deg)  // instead of * 5
```

**Image Sizes:**
```tsx
// Larger images
className="w-[500px] h-[600px] ..."  // instead of w-[400px] h-[500px]

// Smaller images
className="w-[300px] h-[400px] ..."
```

**Image Positions:**
```tsx
// Move left layer more to the left
className="absolute left-1/6"  // instead of left-1/4

// Move right layer more to the right
className="absolute right-1/6"  // instead of right-1/4
```

---

## Current Image Layers

1. **Background** (slowest movement):
   - Movement: 10px
   - Blurred and faded
   - Full screen

2. **Middle** (medium movement):
   - Movement: 30px
   - Rotation: 5deg
   - Center position

3. **Left** (fast movement):
   - Movement: 50px
   - Rotation: 8deg
   - Left quarter position

4. **Right** (medium-fast movement):
   - Movement: 40px
   - Rotation: 6deg
   - Right quarter position

---

## Tips for Best Results

✅ **Use high-quality images** - Clear, well-lit product photos
✅ **Remove backgrounds** - PNG with transparent background works best
✅ **Consistent lighting** - All images should have similar lighting
✅ **Same model/style** - Use images from the same photoshoot
✅ **Optimize file sizes** - Compress images to load faster

---

## Example Image Layout

```
[Background - Full body shot, blurred]
    [Left - Side view hoodie]
        [Middle - Front view hoodie] (CENTER)
    [Right - Back view hoodie]
```

---

## How It Works

1. **Mouse moves** → JavaScript tracks position
2. **Position calculated** → Relative to hero section
3. **Images transform** → Each layer moves at different speed
4. **3D rotation** → Images tilt based on mouse position
5. **Smooth transition** → CSS eases the movement

---

## Testing

1. **Move your mouse** around the hero section
2. **Images should follow** your cursor
3. **Different speeds** create depth
4. **Rotation adds** 3D effect

---

**Replace the placeholder images with your product photos to see your designs come to life!** 🎨✨
