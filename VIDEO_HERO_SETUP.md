# Hero Video Background Setup

## Current Setup

The hero section now has a **video background** with:
- ✅ Auto-playing video
- ✅ Looping continuously
- ✅ Muted (required for autoplay)
- ✅ Dark overlay for text readability
- ✅ Responsive design

---

## Using Your Own Video

### Option 1: Local Video File

1. **Add your video** to `/public` folder:
   ```
   /public/hero-video.mp4
   ```

2. **Update the video source** in `Hero.tsx`:
   ```tsx
   <source src="/hero-video.mp4" type="video/mp4" />
   ```

### Option 2: Online Video (Current)

Currently using a free stock video from Mixkit:
```
https://assets.mixkit.co/videos/preview/mixkit-person-wearing-a-black-hoodie-in-a-dark-room-42862-large.mp4
```

**To change:**
- Replace the URL in `src/components/Hero.tsx`
- Line with `<source src="..."`

---

## Recommended Video Specs

For best performance:
- **Format**: MP4 (H.264 codec)
- **Duration**: 10-30 seconds (will loop)
- **Resolution**: 1920x1080 (Full HD)
- **File size**: Under 5MB (compress if needed)
- **Aspect ratio**: 16:9
- **Content**: Dark/moody footage works best

---

## Free Video Sources

1. **Pexels Videos**: https://www.pexels.com/videos/
2. **Mixkit**: https://mixkit.co/free-stock-video/
3. **Coverr**: https://coverr.co/
4. **Videvo**: https://www.videvo.net/

**Search terms:**
- "streetwear fashion"
- "urban style"
- "hoodie model"
- "dark fashion"
- "modern clothing"

---

## Video Compression

If your video is too large:

**Online tools:**
- https://www.freeconvert.com/video-compressor
- https://www.videosmaller.com/

**Settings:**
- Target size: 3-5MB
- Resolution: 1920x1080
- Bitrate: 2000-3000 kbps

---

## Customization

### Change overlay darkness:
In `Hero.tsx`, find:
```tsx
<div className="absolute inset-0 bg-black/60" />
```

Change `/60` to:
- `/40` - Lighter (more video visible)
- `/80` - Darker (more contrast)

### Remove gradient:
Delete this line:
```tsx
<div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
```

---

## Current Features

✅ **Full-screen video background**
✅ **Auto-play on page load**
✅ **Seamless looping**
✅ **Mobile optimized**
✅ **Dark overlay for readability**
✅ **Centered content**
✅ **Two CTA buttons**
✅ **Scroll indicator**

---

**The video background is live! Replace the video URL or add your own file to customize it!** 🎥
