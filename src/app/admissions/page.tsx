import { AdmissionsModalCTA } from "@/components/sections/AdmissionsModalCTA";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { schoolProfile } from "@/lib/siteContent";

const requirements = [schoolProfile.admissionsRequirements[0]];

const process = [schoolProfile.admissionsProcess[0]];

export default function AdmissionsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Admissions"
        description={`Admissions information for ${schoolProfile.name}.`}
      />

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Admission Requirements">
          <ul className="list-disc space-y-2 pl-5">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
        <Card title="Application Process">
          <ol className="list-decimal space-y-2 pl-5">
            {process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Card>
      </section>

      <section>
        <Card title="Tuition and Fees Information">{schoolProfile.tuitionInfo}</Card>
      </section>

      <section className="rounded-3xl border border-brand-100 bg-white p-6 shadow-soft">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-ink-900">Application Form</h2>
          <AdmissionsModalCTA />
        </div>

        <form className="grid gap-4 md:grid-cols-2" aria-label="Admissions form">
          <FormField id="student-name" label="Student Full Name" required />
          <FormField id="parent-name" label="Parent/Guardian Name" required />
          <FormField id="email" label="Email" type="email" required />
          <FormField id="phone" label="Phone Number" type="tel" required />
          <FormField id="grade" label="Applying For Grade" placeholder="e.g. Grade 9" required />
          <FormField id="start-term" label="Preferred Start Term" placeholder="e.g. Fall 2026" required />
          <div className="md:col-span-2">
            <label htmlFor="notes" className="mb-2 block text-sm font-medium text-ink-900">
              Additional Notes
            </label>
            <textarea
              id="notes"
              rows={4}
              className="w-full rounded-xl border border-ink-300 p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
          <div className="md:col-span-2">
            <Button type="submit">Submit Application</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
