import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { departments } from "@/lib/data";
import { PENDING_CONTENT, schoolProfile, specialPrograms, subjectsOffered } from "@/lib/siteContent";
const calendar = [
  { term: PENDING_CONTENT, date: PENDING_CONTENT },
  { term: PENDING_CONTENT, date: PENDING_CONTENT },
  { term: PENDING_CONTENT, date: PENDING_CONTENT }
];

export default function AcademicsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Academics"
        description={`Academic information for ${schoolProfile.name}.`}
      />

      <section className="grid gap-6 md:grid-cols-2">
        <Card title="Departments">
          <ul className="list-disc space-y-2 pl-5">
            {departments.map((department) => (
              <li key={department}>{department}</li>
            ))}
          </ul>
        </Card>
        <Card title="Subjects Offered">
          <ul className="list-disc space-y-2 pl-5">
            {subjectsOffered.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section>
        <Card title="Special Programs">
          <ul className="list-disc space-y-2 pl-5">
            {specialPrograms.map((program) => (
              <li key={program}>{program}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Academic Calendar">
          <div className="space-y-2">
            {calendar.map((item) => (
              <div key={item.term} className="rounded-xl bg-ink-100 p-3">
                <p className="font-semibold text-ink-900">{item.term}</p>
                <p className="text-sm text-ink-600">{item.date}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Faculty Highlights">
          {PENDING_CONTENT}
        </Card>
      </section>
    </div>
  );
}
