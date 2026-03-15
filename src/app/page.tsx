import { AcademicCapIcon, NewspaperIcon, TrophyIcon } from "@heroicons/react/24/outline";
import { HomeHero } from "@/components/sections/HomeHero";
import { Card } from "@/components/ui/Card";
import { latestNews } from "@/lib/data";
import { PENDING_CONTENT, schoolProfile } from "@/lib/siteContent";

const highlights = [
  {
    title: "Departments",
    icon: AcademicCapIcon,
    copy: "Verified department information is available in the academics section."
  },
  {
    title: "Institutional Information",
    icon: TrophyIcon,
    copy: "All content on this site is published from school-administration verified records."
  },
  {
    title: "School News",
    icon: NewspaperIcon,
    copy: "Latest verified updates are available in the news and events section."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-14">
      <HomeHero />

      <section aria-labelledby="quick-intro" className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="quick-intro" className="text-2xl font-bold text-ink-900">
            A School Community Built on Purpose
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-700">
            {schoolProfile.name} ({schoolProfile.yearEstablished}) is located at {schoolProfile.address}.
          </p>
        </div>
        <Card title="Enrollment Open">
          {PENDING_CONTENT}
        </Card>
      </section>

      <section aria-labelledby="highlights" className="space-y-5">
        <h2 id="highlights" className="text-2xl font-bold text-ink-900">
          Key Highlights
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((highlight) => (
            <Card key={highlight.title} title={highlight.title}>
              <highlight.icon className="mb-3 h-8 w-8 text-brand-600" />
              {highlight.copy}
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="latest-news" className="space-y-5">
        <h2 id="latest-news" className="text-2xl font-bold text-ink-900">
          Latest News
        </h2>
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
    </div>
  );
}
