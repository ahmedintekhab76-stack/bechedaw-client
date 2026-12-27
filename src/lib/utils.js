export const taka = (value) => `৳${Number(value || 0).toLocaleString('en-IN')}`;
export const date = (value) => (value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-');

export function dashboardPath(user) {
  if (user?.role === 'admin') return '/dashboard/admin';
  if (user?.role === 'seller') return '/dashboard/seller';
  return '/dashboard/user';
}

// Makes a photo small before sending it, so uploads stay fast
export function compressImage(file, size = 1000) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file'));
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, size / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = image.width * scale;
      canvas.height = image.height * scale;
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(image.src);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    image.onerror = () => reject(new Error('Could not read this image'));
    image.src = URL.createObjectURL(file);
  });
}
