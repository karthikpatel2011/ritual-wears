import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { Upload, X, Loader2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface ImageUploadProps {
    value: string;
    onChange: (url: string) => void;
    label?: string;
}

const ImageUpload = ({ value, onChange, label = "Product Image" }: ImageUploadProps) => {
    const [isUploading, setIsUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(value);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            toast.error('Please select an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image size should be less than 5MB');
            return;
        }

        setIsUploading(true);

        try {
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);

            // Upload to Cloudinary
            const imageUrl = await uploadImageToCloudinary(file);
            onChange(imageUrl);
            toast.success('Image uploaded successfully!');
        } catch (error) {
            toast.error('Failed to upload image');
            setPreviewUrl(value);
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemove = () => {
        setPreviewUrl('');
        onChange('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleUrlInput = (url: string) => {
        setPreviewUrl(url);
        onChange(url);
    };

    return (
        <div className="space-y-4">
            <Label>{label}</Label>

            {/* Preview */}
            {previewUrl ? (
                <div className="relative w-full aspect-square max-w-xs rounded-lg overflow-hidden border border-border bg-muted">
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                    />
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>
            ) : (
                <div className="w-full aspect-square max-w-xs rounded-lg border-2 border-dashed border-border bg-muted/50 flex flex-col items-center justify-center gap-4 p-6">
                    <ImageIcon className="w-12 h-12 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground text-center">
                        No image selected
                    </p>
                </div>
            )}

            {/* Upload Button */}
            <div className="flex gap-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex-1"
                >
                    {isUploading ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Uploading...
                        </>
                    ) : (
                        <>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Image
                        </>
                    )}
                </Button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                />
            </div>

            {/* URL Input (Alternative) */}
            <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Or paste image URL</Label>
                <Input
                    type="url"
                    value={value}
                    onChange={(e) => handleUrlInput(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    disabled={isUploading}
                />
            </div>

            <p className="text-xs text-muted-foreground">
                Supported formats: JPG, PNG, WebP (max 5MB)
            </p>
        </div>
    );
};

export default ImageUpload;
