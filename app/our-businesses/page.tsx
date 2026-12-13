import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import BusinessSearch from "@/components/BusinessSearch";
import { getAllBusinesses } from "@/lib/businesses";

export const metadata: Metadata = {
  title: "Business directory",
  description: "Find shops, restaurants, and services along Staten Island’s Forest Avenue.",
};

export default function OurBusinessesPage() {
  const businesses = getAllBusinesses();
  return (
    <>
      <Hero
        eyebrow="Explore the district"
        title="Business directory"
        subtitle={`Browse ${businesses.length} local businesses from Hart Boulevard to Broadway.`}
        backgroundImageUrl="/photos/legacy/gifted.jpg"
        primaryCta={{ label: "View district map", href: "/map" }}
      />
      <section className="frame directory-section" aria-label="Find a business">
        <BusinessSearch businesses={businesses} />
      </section>
      <section className="listing-callout">
        <div className="frame">
          <h2>Is your business missing?</h2>
          <Link className="pill solid" href="/contact">
            Submit your business
          </Link>
        </div>
      </section>
    </>
  );
}
