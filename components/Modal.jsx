"use client";

import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";

import Image from "next/image";

const Modal = ({ children }) => {
  const modalRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!modalRef.current?.open) {
      modalRef.current?.showModal();
    }
  }, []);

  function onHide() {
    router.back();
  }

  return createPortal(
    <dialog
      ref={modalRef}
      onClose={onHide}
      className="shadow-black shadow-md border border-gray flex flex-col p-2 rounded-md dark:bg-black dark:bg-opacity-95 dark:text-gray-100 m-auto"
    >
      <span onClick={onHide} className="flex justify-end cursor-pointer">
        <Image src="/x.svg" alt="close" width={30} height={30} />
      </span>
      {children}
    </dialog>,
    document.getElementById("modal-root-content"),
  );
};

export default Modal;
