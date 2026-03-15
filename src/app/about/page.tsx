import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { facilities } from "@/lib/data";
import { leadershipTeam, PENDING_CONTENT, schoolProfile } from "@/lib/siteContent";

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title={`About ${schoolProfile.name}`}
        description={schoolProfile.motto}
      />

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="School History">
          {schoolProfile.history}
        </Card>
        <Card title="Mission and Vision">
          <p>Mission: {schoolProfile.mission}</p>
          <p className="mt-3">Vision: {schoolProfile.vision}</p>
          <p className="mt-3">Core Values: {schoolProfile.coreValues.join(", ")}</p>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Leadership Team">
          <ul className="space-y-3">
            {leadershipTeam.map((leader) => (
              <li key={leader.name}>
                <p className="font-semibold text-ink-900">{leader.name}</p>
                <p className="text-sm text-ink-600">{leader.position}</p>
                <p className="text-sm text-ink-600">{leader.bio || PENDING_CONTENT}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="School Facilities">
          <ul className="list-disc space-y-2 pl-5">
            {facilities.map((facility) => (
              <li key={facility}>{facility}</li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="overflow-hidden rounded-3xl border border-brand-100">
        <Image
          src={leadershipTeam[0].photo || "/media/school-logo.png"}
          alt="School leadership"
          width={1200}
          height={700}
          className="h-[300px] w-full object-cover"
        />
      </section>
    </div>
  );
}
