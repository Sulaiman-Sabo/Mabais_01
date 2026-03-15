import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { PENDING_CONTENT, schoolProfile } from "@/lib/siteContent";

const quickLinks = [
  { label: "Admissions", href: "/admissions" },
  { label: "Academics", href: "/academics" },
  { label: "Student Portal", href: "/student-portal" },
  { label: "Staff Portal", href: "/staff-portal" }
];

export function Footer() {
  const socialItems = [
    { label: "Facebook", href: schoolProfile.socials.facebook, icon: FaFacebook },
    { label: "Instagram", href: schoolProfile.socials.instagram, icon: FaInstagram },
    { label: "LinkedIn", href: schoolProfile.socials.linkedin, icon: FaLinkedin },
    { label: "X", href: schoolProfile.socials.x, icon: FaXTwitter }
  ];

  return (
    <footer className="mt-20 border-t border-brand-100 bg-ink-900 text-ink-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <section>
          <h2 className="text-lg font-semibold">{schoolProfile.name}</h2>
          <p className="mt-3 text-sm leading-6 text-ink-300">
            {schoolProfile.motto}
          </p>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-300">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-300">Newsletter</h2>
          <form className="mt-4 flex flex-col gap-3" aria-label="Newsletter subscription">
            <label htmlFor="newsletter-email" className="text-sm text-ink-300">
              Get monthly school updates
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              className="rounded-xl border border-ink-500 bg-ink-700 px-3 py-2 text-sm text-white placeholder:text-ink-300"
            />
            <button className="rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-accent-300" type="button">
              Subscribe
            </button>
          </form>

          <div className="mt-6 flex items-center gap-4">
            {socialItems.map((item) => {
              if (!item.href) {
                return (
                  <span key={item.label} className="inline-flex items-center gap-1 text-xs text-ink-300">
                    <item.icon />
                    {item.label}: {PENDING_CONTENT}
                  </span>
                );
              }

              return (
                <a key={item.label} href={item.href} aria-label={item.label} className="text-ink-300 hover:text-white">
                  <item.icon />
                </a>
              );
            })}
          </div>
        </section>
      </div>
      <div className="border-t border-ink-700 px-4 py-4 text-center text-xs text-ink-300">
        Copyright {new Date().getFullYear()} {schoolProfile.name}. All rights reserved.
      </div>
    </footer>
  );
}
