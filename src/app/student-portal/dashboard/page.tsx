import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { Card } from "@/components/ui/Card";
import { NotificationAlert } from "@/components/ui/NotificationAlert";
import { PENDING_CONTENT } from "@/lib/siteContent";

export default function StudentDashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
      <DashboardSidebar role="student" />

      <section className="space-y-6">
        <h1 className="text-3xl font-bold text-ink-900">Student Dashboard</h1>
        <NotificationAlert message={PENDING_CONTENT} />

        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Course Materials">
            <ul className="space-y-2">
              <li>{PENDING_CONTENT}</li>
            </ul>
          </Card>
          <Card title="Assignments">
            <ul className="space-y-2">
              <li>{PENDING_CONTENT}</li>
            </ul>
          </Card>
        </div>

        <Card title="Notifications Panel">
          <ul className="space-y-2">
            <li>{PENDING_CONTENT}</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
