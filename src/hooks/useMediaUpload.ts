import { useState, useCallback } from 'react';

interface UseMediaUploadOptions {
  maxSizeMB?: number;
  acceptedTypes?: string[];
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

interface UseMediaUploadReturn {
  file: File | null;
  preview: string | null;
  loading: boolean;
  error: string | null;
  progress: number;
  handleFileSelect: (file: File) => Promise<void>;
  handleCapture: () => Promise<void>;
  reset: () => void;
}

export function useMediaUpload(options: UseMediaUploadOptions = {}): UseMediaUploadReturn {
  const {
    maxSizeMB = 5,
    acceptedTypes = ['image/jpeg', 'image/png', 'image/heic'],
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 0.8,
  } = options;

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const reset = useCallback(() => {
    setFile(null);
    setPreview(null);
    setLoading(false);
    setError(null);
    setProgress(0);
  }, []);

  const validateFile = useCallback((file: File): string | null => {
    if (!acceptedTypes.includes(file.type)) {
      return `File type not supported. Please upload: ${acceptedTypes.join(', ')}`;
    }

    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      return `File size must be less than ${maxSizeMB}MB`;
    }

    return null;
  }, [acceptedTypes, maxSizeMB]);

  const processImage = useCallback(async (file: File): Promise<File> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions while maintaining aspect ratio
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to create blob'));
              return;
            }

            const processedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });

            resolve(processedFile);
          },
          'image/jpeg',
          quality
        );
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
    });
  }, [maxWidth, maxHeight, quality]);

  const handleFileSelect = useCallback(async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      setProgress(0);

      const validationError = validateFile(file);
      if (validationError) {
        throw new Error(validationError);
      }

      // Process the image
      const processedFile = await processImage(file);
      
      // Create preview
      const previewUrl = URL.createObjectURL(processedFile);
      
      setFile(processedFile);
      setPreview(previewUrl);
      setProgress(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
      setFile(null);
      setPreview(null);
    } finally {
      setLoading(false);
    }
  }, [validateFile, processImage]);

  const handleCapture = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setProgress(0);

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement('video');
      video.srcObject = stream;
      await video.play();

      // Create canvas to capture frame
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Failed to get canvas context');
      }

      // Draw video frame to canvas
      ctx.drawImage(video, 0, 0);

      // Stop video stream
      stream.getTracks().forEach(track => track.stop());

      // Convert canvas to blob
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(blob => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to create blob'));
        }, 'image/jpeg', quality);
      });

      // Create file from blob
      const capturedFile = new File([blob], `capture-${Date.now()}.jpg`, {
        type: 'image/jpeg',
        lastModified: Date.now(),
      });

      await handleFileSelect(capturedFile);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to capture image');
      setFile(null);
      setPreview(null);
    } finally {
      setLoading(false);
    }
  }, [handleFileSelect, quality]);

  return {
    file,
    preview,
    loading,
    error,
    progress,
    handleFileSelect,
    handleCapture,
    reset,
  };
}

// Example usage:
/*
const ImageUploader = () => {
  const {
    preview,
    loading,
    error,
    progress,
    handleFileSelect,
    handleCapture,
  } = useMediaUpload({
    maxSizeMB: 2,
    maxWidth: 1280,
    maxHeight: 720,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={loading}
      />
      <Button
        onClick={handleCapture}
        disabled={loading}
      >
        Take Photo
      </Button>
      
      {loading && <LinearProgress value={progress} />}
      {error && <Alert severity="error">{error}</Alert>}
      {preview && <img src={preview} alt="Preview" />}
    </div>
  );
};
*/
