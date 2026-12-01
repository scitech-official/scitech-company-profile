"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  /** id of the element that names the dialog (its visible title). */
  labelledBy: string;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible modal built on the native <dialog> element.
 * Mount it only while open: showModal() gives focus containment, Esc handling
 * and an inert page behind it; on unmount, focus returns to the opener.
 */
export default function Modal({ labelledBy, onClose, className = "", children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    if (!dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      onCancel={(e) => {
        // Esc: let React state drive closing so the component unmounts cleanly.
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // A click on the ::backdrop targets the <dialog> element itself.
        if (e.target === e.currentTarget) onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] p-0 bg-transparent border-0 overflow-visible backdrop:bg-black/70 ${className}`}
    >
      <div className="animate-scale-in">{children}</div>
    </dialog>
  );
}
