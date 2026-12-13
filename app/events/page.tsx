import type { Metadata } from "next";
import Hero from "@/components/Hero";
import EventCard from "@/components/EventCard";
import { getAllEvents, isUpcoming } from "@/lib/events";
import { socialLinks } from "@/lib/socialLinks";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "District events",
  description: "Find neighborhood events and look back through the Forest Avenue BID calendar.",
};

export default function EventsPage() {
  const events = getAllEvents();
  const upcoming = events.filter((e) => isUpcoming(e.endDate || e.date)).reverse();
  const past = events.filter((e) => !isUpcoming(e.endDate || e.date));
  const years = [...new Set(past.map((event) => event.date.slice(0, 4)))];
  return (
    <>
      <Hero
        eyebrow="District calendar"
        title="Neighborhood events"
        subtitle="Seasonal strolls, merchant meetups, and gatherings along Forest Avenue."
        backgroundImageUrl="/photos/legacy/girl-scout-caroling-pastosas.jpg"
        primaryCta={{ href: "/api/events/calendar", download: true, label: "Download calendar (.ics)" }}
      />
      <div className="frame programs">
        <section className="calendar-grid calendar-year">
          <div>
            <p className="kicker">On the calendar</p>
            <h2>Coming up</h2>
          </div>
          <div>
            {upcoming.length ? (
              upcoming.map((event) => <EventCard event={event} key={event.slug} />)
            ) : (
              <>
                <p className="section-note">
                  New dates will appear here when announced. Follow the BID for event updates and
                  highlights.
                </p>
                <div className="footer-social">
                  {Object.entries(socialLinks.forestAveBid).map(([name, href]) => (
                    <a
                      className="underlink"
                      href={href}
                      key={name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name === "youtube" ? "YouTube" : name}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
        {years.map((year) => (
          <section key={year} className="calendar-grid calendar-year" aria-label={`Events in ${year}`}>
            <div>
              <p className="kicker">Event archive</p>
              <h2>{year}</h2>
            </div>
            <div>
              {past
                .filter((e) => e.date.startsWith(year))
                .map((event) => (
                  <EventCard event={event} key={event.slug} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
