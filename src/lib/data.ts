import { EventItem, NavItem, NewsItem } from "@/types";
import { PENDING_CONTENT } from "@/lib/siteContent";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News & Events", href: "/news-events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const latestNews: NewsItem[] = [
  {
    title: "School Resumption from Ramadan Holiday",
    excerpt: "Resuming from a 6 weeks holiday 2026 Ramadan",
    date: "31st March, 2026",
    category: "Holidays"
  }
];

export const upcomingEvents: EventItem[] = [
  {
    title: "Inter-class Musabaqah",
    date: "Immediately after sallah",
    location: "School Compound"
  }
];

export const departments = [
  "Qur'anic Sciences & Islamic Studies",
  "Science & Technology",
  "Mentorship & Community Development"
];

export const facilities = [PENDING_CONTENT];
