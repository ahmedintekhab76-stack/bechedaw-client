'use client';
// An icon on a photo that opens the whole picture in full screen
import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';

export default function FullImage({ src, alt, className = 'right-3 bottom-3' }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  function show() {
    setOpen(true);
    dialog.current.showModal();
  }

  return (
    <>
      <button type="button" onClick={show} aria-label="View full photo" className={`btn btn-circle btn-sm absolute z-10 ${className}`}>
        <Maximize2 size={15} />
      </button>
      <dialog ref={dialog} onClose={() => setOpen(false)} onClick={() => dialog.current.close()} className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-4">
        {open && (
          <>
            <img src={src} alt={alt} className="size-full object-contain" />
            <button type="button" aria-label="Close" className="btn btn-circle absolute top-4 right-4"><X /></button>
          </>
        )}
      </dialog>
    </>
  );
}
