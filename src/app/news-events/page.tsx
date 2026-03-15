import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/layout/PageHeader";
import { latestNews, upcomingEvents } from "@/lib/data";
import { PENDING_CONTENT } from "@/lib/siteContent";

export default function NewsEventsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="News and Events"
        description="Explore announcements, campus stories, and upcoming activities."
      />

      <section>
        <h2 className="mb-4 text-2xl font-bold text-ink-900">Latest Articles</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {latestNews.map((item) => (
            <Card key={item.title} title={item.title}>
              <p>{item.excerpt}</p>
              <p className="mt-4 text-xs uppercase tracking-wide text-ink-500">
                {item.category} • {item.date}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Event Calendar">
          <ul className="space-y-3">
            {upcomingEvents.map((event) => (
              <li key={event.title} className="rounded-xl bg-ink-100 p-3">
                <p className="font-semibold text-ink-900">{event.title}</p>
                <p className="text-sm text-ink-600">
                  {event.date} • {event.location}
                </p>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Featured Announcements">
          {PENDING_CONTENT}
        </Card>
      </section>
    </div>
  );
}
