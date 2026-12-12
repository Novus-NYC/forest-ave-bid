import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import BusinessCard from "@/components/BusinessCard";
import { getAllBusinesses, getBusinessBySlug, getRelatedBusinesses } from "@/lib/businesses";
import { hasDistrictPin } from "@/lib/districtMap";

type Params = { slug: string };

export async function generateStaticParams() {
  return getAllBusinesses().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) return { title: "Business not found" };
  return {
    title: business.name,
    description:
      business.description ??
      business.address ??
      `${business.name} in the Forest Avenue BID business directory.`,
  };
}

export default async function BusinessProfilePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) notFound();

  const related = getRelatedBusinesses(business, 6);
  const mapQuery = business.address
    ? encodeURIComponent(`${business.name}, ${business.address}`)
    : encodeURIComponent(business.name);

  return (
    <>
      <Hero
        eyebrow={business.category}
        title={business.name}
        subtitle={business.address}
        backgroundImageUrl={business.image}
      />
      <div className="frame profile-grid">
        <div>
          <Link className="underlink" href="/our-businesses">
            Back to directory
          </Link>
          <h2 className="mt-8">Plan a visit</h2>
          {business.description && <p className="section-note">{business.description}</p>}
          <dl className="contact-info">
            {business.address && (
              <div>
                <dt className="micro">Address</dt>
                <dd>{business.address}</dd>
              </div>
            )}
            {business.phone && (
              <div>
                <dt className="micro">Phone</dt>
                <dd>
                  <a href={`tel:${business.phone.replace(/\D/g, "")}`}>{business.phone}</a>
                </dd>
              </div>
            )}
            {business.website && (
              <div>
                <dt className="micro">Website</dt>
                <dd>
                  <a
                    className="underlink"
                    href={business.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <div className="cover-actions">
            <a
              className="pill solid"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
            <Link
              className="underlink"
              href={hasDistrictPin(business) ? `/map?business=${business.slug}` : "/map"}
            >
              {hasDistrictPin(business) ? "View on district map" : "Explore district map"}
            </Link>
          </div>
        </div>
        <section>
          <h2 className="mb-6">Related businesses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <BusinessCard key={item.slug} business={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
