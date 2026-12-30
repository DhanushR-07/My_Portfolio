/**
 * Safely reads and resizes an uploaded image file to a data URL suitable
 * for previewing and storing in localStorage without exceeding quota.
 */
export function compressImageFile(file, options = {}) {
  const {
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.82,
    preserveAlpha = false,
  } = options;

  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }

    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, or WebP).'));
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      reject(new Error('Image is too large (max 15 MB).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the image file.'));
      img.onload = () => {
        const scale = Math.min(
          1,
          maxWidth / img.width,
          maxHeight / img.height
        );
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas is unavailable in this browser.'));
          return;
        }

        const isTransparentType =
          preserveAlpha &&
          (file.type === 'image/png' || file.type === 'image/webp');

        if (!isTransparentType) {
          ctx.fillStyle = '#0e0e0e';
          ctx.fillRect(0, 0, targetWidth, targetHeight);
        }

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        let dataUrl;
        if (isTransparentType) {
          // Try WebP with alpha first (dramatically smaller than PNG for localStorage)
          dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/png');
          }
        } else {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
