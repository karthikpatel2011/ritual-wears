// Cloudinary configuration for image uploads
// Get these from: https://cloudinary.com/console

export const cloudinaryConfig = {
    cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
    uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '',
};

// Upload image to Cloudinary
export const uploadImageToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', cloudinaryConfig.uploadPreset);
    formData.append('folder', 'ritual-wears/products');

    try {
        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`,
            {
                method: 'POST',
                body: formData,
            }
        );

        if (!response.ok) {
            throw new Error('Failed to upload image');
        }

        const data = await response.json();
        return data.secure_url; // Returns the image URL
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};

// Get optimized image URL
export const getOptimizedImageUrl = (url: string, width = 800, quality = 'auto') => {
    if (!url.includes('cloudinary.com')) {
        return url; // Return original URL if not a Cloudinary image
    }

    // Insert transformation parameters into Cloudinary URL
    const parts = url.split('/upload/');
    if (parts.length === 2) {
        return `${parts[0]}/upload/w_${width},q_${quality},f_auto/${parts[1]}`;
    }
    return url;
};
