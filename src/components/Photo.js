'use client';
// Shows your photo from public/photos, or the drawing if the photo is not there yet
import { useEffect, useRef, useState } from 'react';

export default function Photo({ name, fallback, alt, className }) {
  const [src, setSrc] = useState(`/photos/${name}.jpg`);
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current?.complete && !ref.current.naturalWidth) setSrc(fallback);
  }, [fallback]);
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setSrc(fallback)} />;
}
