import Image from "next/image";
import Link from "next/link";
import type { Business } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcons";

export default function BusinessCard({ business }: { business: Business }) {
  const profile = `/our-businesses/${business.slug}`;
  return (
    <article className="listing-card">
      <Link href={profile} className="listing-cover" aria-label={business.name} tabIndex={-1}>
        {business.image ? (
          <Image
            src={business.image}
            alt=""
            fill
            sizes="(max-width: 640px) 95vw, (max-width: 1000px) 45vw, 30vw"
          />
        ) : (
          <CategoryIcon category={business.category} className="h-12 w-12" />
        )}
      </Link>
      <div className="listing-body">
        <p className="micro">{business.category}</p>
        <h3>
          <Link href={profile}>{business.name}</Link>
        </h3>
        {business.address && <p>{business.address}</p>}
        <div className="listing-links">
          <Link href={profile}>View profile</Link>
          {business.phone && (
            <a href={`tel:${business.phone.replace(/\D/g, "")}`} aria-label={`Call ${business.name}`}>
              Call
            </a>
          )}
          {business.website && (
            <a href={business.website} target="_blank" rel="noopener noreferrer">
              Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
