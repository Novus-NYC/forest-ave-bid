import Image from "next/image";
import Link from "next/link";
import AvenueGallery from "@/components/AvenueGallery";
import EventCard from "@/components/EventCard";
import { getAllBusinesses } from "@/lib/businesses";
import { getAllEvents, isUpcoming } from "@/lib/events";

export const revalidate = 3600;

const stops = ["pastosa-ravioli", "beans-leaves-coffee-tea-cafe", "kettle-black"];

export default function HomePage() {
  const directory = getAllBusinesses();
  const events = getAllEvents();
  const upcoming = events.filter((event) => isUpcoming(event.endDate || event.date)).reverse();
  const featured = (upcoming.length ? upcoming : events).slice(0, 3);
  return (
    <>
      <AvenueGallery />
      <div className="corridor-band">
        <div className="frame corridor-inner">
          <span className="micro">The district</span>
          <div className="corridor-route">
            <span>Hart Boulevard</span>
            <i aria-hidden="true" />
            <span>Broadway</span>
          </div>
          <Link href="/map" className="underlink">
            Explore the map
          </Link>
        </div>
      </div>

      <section className="frame home-section" aria-labelledby="shops-heading">
        <div className="section-top">
          <div>
            <p className="kicker">Business directory</p>
            <h2 id="shops-heading">
              Along the <em>avenue.</em>
            </h2>
          </div>
          <Link className="underlink" href="/our-businesses">
            All {directory.length} businesses
          </Link>
        </div>
        <div className="merchant-grid">
          {stops.map((slug) => {
            const business = directory.find((item) => item.slug === slug);
            if (!business) return null;
            return (
              <Link href={`/our-businesses/${slug}`} className="merchant" key={slug}>
                <div className="merchant-photo">
                  {business.image && (
                    <Image src={business.image} alt="" fill sizes="(max-width: 620px) 100vw, 33vw" />
                  )}
                </div>
                <p className="micro">{business.category}</p>
                <h3>{business.name}</h3>
                <p>{business.address?.split(",")[0]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="calendar-section" aria-labelledby="calendar-title">
        <div className="frame calendar-grid">
          <div>
            <p className="kicker">District calendar</p>
            <h2 id="calendar-title">
              {upcoming.length ? "Coming up" : "Around the"}{" "}
              <em>{upcoming.length ? "next." : "neighborhood."}</em>
            </h2>
            <p className="section-note">
              {upcoming.length
                ? "Join the next gathering on Forest Avenue."
                : "Revisit recent gatherings, from merchant meetups to neighborhood celebrations."}
            </p>
            <Link className="underlink" href="/events">
              View the calendar
            </Link>
          </div>
          <div>
            {featured.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="frame home-section district-story" aria-labelledby="bid-title">
        <div className="story-photo">
          <Image
            src="/photos/legacy/planter-volunteers-jeans-fine-wines.jpg"
            alt="Neighbors caring for a sidewalk planter on Forest Avenue"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="kicker">The BID at work</p>
          <h2 id="bid-title">
            Caring for the <em>corridor.</em>
          </h2>
          <p className="section-note">
            Forest Avenue merchants and property owners work together to care for the sidewalks, support
            local businesses, and bring neighbors together.
          </p>
          <div className="cover-actions">
            <Link className="pill solid" href="/services">
              Business support
            </Link>
            <Link className="underlink" href="/about">
              About the BID
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
