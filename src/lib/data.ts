import { EventItem, NavItem, NewsItem } from "@/types";
import { PENDING_CONTENT, siteContent } from "@/lib/siteContent";

export const navItems: NavItem[] = siteContent.navigation;

export const latestNews: NewsItem[] = siteContent.newsArticles.map((news) => ({
  title: news.title,
  excerpt: news.summary,
  date: news.date,
  category: news.category
}));

export const upcomingEvents: EventItem[] = siteContent.events.map((event) => ({
  title: event.title,
  date: event.date,
  location: event.location
}));

export const departments = siteContent.academicPrograms.departments;

export const facilities = siteContent.facilities.map((facility) => {
  if (facility.name === PENDING_CONTENT) {
    return PENDING_CONTENT;
  }

  return `${facility.name}: ${facility.description}`;
});
