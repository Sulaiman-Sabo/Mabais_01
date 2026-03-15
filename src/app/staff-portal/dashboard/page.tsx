import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PENDING_CONTENT } from "@/lib/siteContent";

export default function StaffDashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
      <DashboardSidebar role="staff" />

      <section className="space-y-6">
        <h1 className="text-3xl font-bold text-ink-900">Staff Dashboard</h1>

        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Teaching Resources Upload">
            <form className="space-y-3" aria-label="Upload resources form">
              <input
                type="text"
                placeholder="Resource title"
                className="w-full rounded-xl border border-ink-300 px-3 py-2 text-sm"
              />
              <input type="file" className="w-full text-sm" />
              <Button type="button">Upload File</Button>
            </form>
          </Card>

          <Card title="Student Performance Management">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-ink-600">
                  <th className="pb-2">Record</th>
                  <th className="pb-2">Details</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2">{PENDING_CONTENT}</td>
                  <td className="py-2">{PENDING_CONTENT}</td>
                  <td className="py-2 text-brand-700">{PENDING_CONTENT}</td>
                </tr>
              </tbody>
            </table>
          </Card>
        </div>
      </section>
    </div>
  );
}
