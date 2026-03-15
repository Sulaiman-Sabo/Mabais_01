"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { schoolProfile } from "@/lib/siteContent";

export function AdmissionsModalCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
      >
        View Scholarship Guide
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Scholarship Information">
        <p>{schoolProfile.scholarshipPolicy}</p>
      </Modal>
    </>
  );
}
