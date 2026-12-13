import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/Hero";
import { getAllEvents, getEventBySlug, formatEventDate } from "@/lib/events";
import type { Event } from "@/lib/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = getAllEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};
  return {
    title: event.title,
    description: event.summary,
    openGraph: {
      title: event.title,
      description: event.summary,
      type: "article",
    },
  };
}

function renderBody(body: string) {
  // Render paragraphs only — no invented bullet lists
  return body
    .split("\n\n")
    .filter(Boolean)
    .map((para, i) => (
      <p key={i} className="mb-4 text-[var(--muted)] leading-relaxed">
        {para}
      </p>
    ));
}

function ParticipantsList({ event }: { event: Event }) {
  const businesses = event.participatingBusinesses ?? [];
  const participants = event.participants ?? [];
  if (businesses.length === 0 && participants.length === 0) return null;

  return (
    <div className="mt-6 pt-6 border-t border-[var(--border)]">
      {businesses.length > 0 && (
        <>
          {/* Source: forestavenuebid.com/spring-stroll-2024/ */}
          <h3 className="font-headline font-semibold text-base text-[var(--brand-primary)] mb-3">
            Participating businesses
          </h3>
          <ul className="space-y-1.5" role="list">
            {businesses.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--brand-secondary)] flex-shrink-0"
                  aria-hidden="true"
                />
                {b}
              </li>
            ))}
          </ul>
        </>
      )}
      {participants.length > 0 && (
        <div className={businesses.length > 0 ? "mt-5" : ""}>
          <h3 className="font-headline font-semibold text-base text-[var(--brand-primary)] mb-3">
            Participants
          </h3>
          <ul className="space-y-1.5" role="list">
            {participants.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--brand-secondary)] flex-shrink-0"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const dateLabel = formatEventDate(event.date, event.endDate || undefined);
  return (
    <>
      <Hero eyebrow={event.type} title={event.title} subtitle={dateLabel} />
      <div className="frame event-detail">
        <article>
          <Link className="underlink" href="/events">
            All events
          </Link>
          <div className="mt-8">{renderBody(event.body)}</div>
          <ParticipantsList event={event} />
        </article>
        <aside>
          <h2>Event details</h2>
          <dl className="contact-info">
            <div>
              <dt className="micro">Date</dt>
              <dd>{dateLabel}</dd>
            </div>
            {event.time && !event.time.includes("TBA") && (
              <div>
                <dt className="micro">Time</dt>
                <dd>{event.time}</dd>
              </div>
            )}
            {event.location && (
              <div>
                <dt className="micro">Location</dt>
                <dd>{event.location}</dd>
              </div>
            )}
          </dl>
          <div className="cover-actions">
            <Link className="pill solid" href="/contact">
              Contact the BID
            </Link>
            {event.sourceUrl && (
              <a className="underlink" href={event.sourceUrl} target="_blank" rel="noopener noreferrer">
                Original post
              </a>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
