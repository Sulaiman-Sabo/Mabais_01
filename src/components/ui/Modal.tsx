"use client";

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Modal({ open, onClose, title, children }: ModalProps) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-ink-900/60" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-ink-900">{title}</DialogTitle>
            <button
              onClick={onClose}
              className="rounded-full p-1 text-ink-700 hover:bg-ink-100"
              aria-label="Close modal"
              type="button"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="text-sm text-ink-700">{children}</div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
