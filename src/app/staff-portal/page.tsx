import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { NotificationAlert } from "@/components/ui/NotificationAlert";

export default function StaffPortalLoginPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Staff Portal"
        description="Secure workspace for teaching resources, communication, and student performance management."
      />

      <section className="mx-auto max-w-xl rounded-3xl border border-brand-100 bg-white p-6 shadow-soft">
        <NotificationAlert message="UI-only demo: staff authentication and role permissions will be integrated via backend APIs." />
        <form className="mt-5 space-y-4" aria-label="Staff login form">
          <FormField id="staff-email" label="Staff Email" type="email" required />
          <FormField id="staff-password" label="Password" type="password" required />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Login</Button>
            <Link href="/staff-portal/dashboard" className="text-sm font-semibold text-brand-700 hover:underline">
              View Dashboard Layout
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
