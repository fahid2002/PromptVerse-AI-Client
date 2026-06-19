'use client';
import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="hard-card relative z-10 w-full max-w-lg rounded-[2rem] p-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-black">{title}</h2>
          <button onClick={onClose} className="btn-outline grid h-9 w-9 place-items-center rounded-full">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
