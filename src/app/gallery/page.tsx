import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { galleryMedia, PENDING_CONTENT } from "@/lib/siteContent";

export default function GalleryPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Gallery"
        description="Moments from classrooms, sports, arts showcases, and student-led community projects."
      />

      <section>
        <h2 className="mb-4 text-2xl font-bold text-ink-900">Photo Links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {galleryMedia.galleryPhotos.map((photo) => (
            <Card key={photo} title="School Photo">
              <a href={photo} className="text-brand-700 underline" target="_blank" rel="noreferrer">
                Open provided media link
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card title="Video Gallery">
          <a href="https://www.youtube.com/@TRUE_ISLAMIC_LIFESTYLE" className="text-brand-700 underline" target="_blank" rel="noreferrer">
            Open official video channel
          </a>
        </Card>
        <Card title="Activity Highlights">
          {PENDING_CONTENT}
        </Card>
      </section>

      <section>
        <Card title="Event Photo Links">
          {galleryMedia.eventPhotos.map((photo) => (
            <a key={photo} href={photo} className="block text-brand-700 underline" target="_blank" rel="noreferrer">
              Open event media link
            </a>
          ))}
        </Card>
      </section>
    </div>
  );
}
