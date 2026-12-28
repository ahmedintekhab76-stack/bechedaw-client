'use client';
// Page-wide extras: moving background, click ripple, back to top
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const Aurora = () => <div className="aurora" aria-hidden><i /><i /><i /></div>;

export function Ripple() {
  useEffect(() => {
    function ripple(event) {
      const button = event.target.closest('.btn');
      if (!button) return;
      const box = button.getBoundingClientRect();
      const size = Math.max(box.width, box.height);
      const dot = document.createElement('span');
      dot.className = 'ripple';
      Object.assign(dot.style, { width: `${size}px`, height: `${size}px`, left: `${event.clientX - box.left - size / 2}px`, top: `${event.clientY - box.top - size / 2}px` });
      button.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    }
    document.addEventListener('pointerdown', ripple);
    return () => document.removeEventListener('pointerdown', ripple);
  }, []);
  return null;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button type="button" aria-label="Back to top" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
          className="btn btn-accent btn-circle fixed bottom-6 left-5 z-40 shadow-xl" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
