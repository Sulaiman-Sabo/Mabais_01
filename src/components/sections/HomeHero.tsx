"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { schoolProfile } from "@/lib/siteContent";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-accent-500/35 bg-gradient-to-br from-ink-900 via-brand-800 to-ink-900 px-6 py-16 text-white shadow-soft sm:px-10">
      <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-accent-300/20 blur-3xl" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative grid items-center gap-8 lg:grid-cols-[180px_1fr]"
      >
        <div className="mx-auto rounded-full border border-accent-500/50 bg-white/95 p-3">
          <Image src="/media/school-logo.png" alt={`${schoolProfile.name} emblem`} width={150} height={150} className="h-auto w-auto" priority />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-accent-300">{schoolProfile.motto}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-accent-100 sm:text-5xl">
            Welcome to {schoolProfile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-brand-100">
            {schoolProfile.name} is committed to educational growth guided by the school administration and verified institutional information.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/admissions" variant="secondary">
              Apply Now
            </Button>
            <Button href="/about" variant="ghost" className="border border-accent-300 text-accent-100 hover:bg-brand-700">
              Learn More
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
