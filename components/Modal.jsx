"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import Image from "next/image";

export default function Modal({ children }) {
  const modalRef = useRef(null);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const dialog = modalRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [mounted]);

  function onHide() {
    router.back();
  }
  if (!mounted) {
    return null;
  }

  return createPortal(
    <dialog
      ref={modalRef}
      onClose={onHide}
      className="m-auto flex max-h-[92vh] w-[calc(100%-24px)] max-w-[720px] flex-col gap-0 overflow-hidden rounded-lg border border-border bg-card p-0 shadow-lg backdrop:bg-black/80"
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onHide}
          className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted align-right"
          aria-label="Close modal"
        >
          <Image src="/x.svg" alt="" width={20} height={20} />
        </button>
      </div>
      {children}
    </dialog>,
    document.body,
  );
}
