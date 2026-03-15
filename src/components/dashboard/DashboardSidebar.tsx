import Link from "next/link";

type DashboardSidebarProps = {
  role: "student" | "staff";
};

const menus = {
  student: ["Overview", "Courses", "Assignments", "Notifications", "Settings"],
  staff: ["Overview", "Classes", "Upload Resources", "Performance", "Messages"]
};

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  return (
    <aside className="rounded-2xl bg-brand-800 p-4 text-brand-50">
      <h2 className="px-2 text-sm font-semibold uppercase tracking-wide">{role} Menu</h2>
      <ul className="mt-4 space-y-1">
        {menus[role].map((item) => (
          <li key={item}>
            <Link
              href="#"
              className="block rounded-lg px-3 py-2 text-sm text-brand-50 transition hover:bg-brand-700"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
