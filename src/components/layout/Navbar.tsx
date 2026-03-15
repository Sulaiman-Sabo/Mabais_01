"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/data";
import { schoolProfile } from "@/lib/siteContent";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-accent-500/30 bg-ink-900/95 text-ink-100 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-tight text-accent-300">
          <Image src="/media/school-logo.png" alt={`${schoolProfile.name} logo`} width={42} height={42} className="rounded-full border border-accent-500/60" />
          <span>{schoolProfile.name}</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${active ? "bg-accent-500 text-ink-900" : "text-ink-100 hover:bg-brand-700"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admissions"
            className="ml-2 rounded-full bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-accent-300"
          >
            Apply Now
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-ink-100 hover:bg-brand-700 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-brand-700 bg-ink-900 md:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-2 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-3 py-2 text-sm text-ink-100 hover:bg-brand-700"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admissions"
                className="block rounded-xl bg-accent-500 px-3 py-2 text-center text-sm font-semibold text-ink-900"
                onClick={() => setOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
