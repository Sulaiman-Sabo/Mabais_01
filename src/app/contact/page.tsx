import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { schoolProfile } from "@/lib/siteContent";

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Contact Us"
        description={`Reach ${schoolProfile.name} for admissions and general inquiries.`}
      />

      <section className="grid gap-6 lg:grid-cols-2">
        <Card title="Contact Form">
          <form className="space-y-4" aria-label="Contact form">
            <FormField id="name" label="Full Name" required />
            <FormField id="contact-email" label="Email" type="email" required />
            <FormField id="subject" label="Subject" required />
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-ink-900">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full rounded-xl border border-ink-300 p-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
            </div>
            <Button type="submit">Send Message</Button>
          </form>
        </Card>

        <div className="space-y-6">
          <Card title="School Contact Details">
            <p>Address: {schoolProfile.address}</p>
            <p className="mt-2">Phone: {schoolProfile.phone}</p>
            <p className="mt-2">Email: {schoolProfile.email}</p>
            <p className="mt-2">Admissions Contact: {schoolProfile.admissionsContact}</p>
            <p className="mt-2">General Inquiry: {schoolProfile.inquiryContact}</p>
          </Card>

          <Card title="Location Map">
            <a href={schoolProfile.mapUrl} className="text-brand-700 underline" target="_blank" rel="noreferrer">
              Open map location
            </a>
          </Card>
        </div>
      </section>
    </div>
  );
}
