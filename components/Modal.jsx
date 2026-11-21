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
    if (!modalRef.current.open && modalRef.current && mounted) {
      modalRef.current.showModal();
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
      className="shadow-black shadow-md border border-gray flex flex-col p-2 rounded-md dark:bg-black dark:bg-opacity-95 dark:text-gray-100 m-auto"
    >
      <button
        type="button"
        onClick={onHide}
        className="flex size-8 items-center justify-center rounded-md transition-colors hover:bg-muted"
        aria-label="Close modal"
      >
        <Image src="/x.svg" alt="" width={20} height={20} />
      </button>
      {children}
    </dialog>,
    document.body,
  );
}
