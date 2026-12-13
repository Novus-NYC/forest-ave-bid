import Link from "next/link";
import type { Event } from "@/lib/types";
import { formatMonthDay } from "@/lib/types";

export default function EventCard({ event }: { event: Event }) {
  const { month, day } = formatMonthDay(event.date);
  return (
    <article>
      <Link href={`/events/${event.slug}`} className="event-entry">
        <time dateTime={event.date} className="date-block">
          <span>{month}</span>
          <b>{day}</b>
          <span>{event.date.slice(0, 4)}</span>
        </time>
        <div>
          <p className="micro">{event.type}</p>
          <h3>{event.title}</h3>
          <p className="event-location">
            {[event.time?.includes("TBA") ? "" : event.time, event.location].filter(Boolean).join(" · ")}
          </p>
        </div>
      </Link>
    </article>
  );
}
