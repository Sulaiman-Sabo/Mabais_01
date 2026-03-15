import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { NotificationAlert } from "@/components/ui/NotificationAlert";

export default function StudentPortalLoginPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Student Portal"
        description="Access your courses, assignments, and updates from one secure dashboard."
      />

      <section className="mx-auto max-w-xl rounded-3xl border border-brand-100 bg-white p-6 shadow-soft">
        <NotificationAlert message="UI-only demo: authentication will be connected to backend identity services later." />
        <form className="mt-5 space-y-4" aria-label="Student login form">
          <FormField id="student-email" label="School Email" type="email" required />
          <FormField id="student-password" label="Password" type="password" required />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Login</Button>
            <Link href="/student-portal/dashboard" className="text-sm font-semibold text-brand-700 hover:underline">
              View Dashboard Layout
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
