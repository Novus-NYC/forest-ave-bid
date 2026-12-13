import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";

export const metadata: Metadata = {
  title: "Business support & services",
  description:
    "Explore merchant support, corridor improvements, and community events from the Forest Avenue BID.",
};

const programs = [
  {
    id: "small-business",
    label: "For merchants",
    title: "Small business support",
    description:
      "The BID promotes Forest Avenue businesses, connects merchants with one another, and helps them reach the right people in City government.",
    image: "/photos/uploads/1000002837.jpg",
    alt: "A customer at a Forest Avenue shop counter",
    href: "/contact",
    action: "Ask for business support",
  },
  {
    id: "revitalization",
    label: "For the district",
    title: "Corridor improvements",
    description:
      "Merchants and property owners help identify what the avenue needs. Their investment supports sidewalk cleaning, graffiti removal, banners, holiday lights, and other improvements along the corridor.",
    image: "/photos/legacy/forest-ave-planter-volunteers.jpg",
    alt: "Forest Avenue volunteers beside a newly planted street tree",
    href: "/contact",
    action: "Share a district concern",
  },
  {
    id: "community",
    label: "For neighbors",
    title: "Community events",
    description:
      "Seasonal strolls, merchant gatherings, and neighborhood celebrations bring people onto the avenue and introduce them to local businesses.",
    image: "/photos/legacy/girl-scout-caroling-pastosas.jpg",
    alt: "A group of young carolers gathered outside Pastosa",
    href: "/events",
    action: "Explore district events",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow="The BID at work"
        title="Business support & services"
        subtitle="How the district supports merchants and cares for Forest Avenue’s shared spaces."
        backgroundImageUrl="/photos/legacy/planter-volunteers-jeans-fine-wines.jpg"
      />
      <div className="frame programs">
        {programs.map((program) => (
          <article key={program.id} id={program.id} className="program">
            <div className="program-photo">
              <Image src={program.image} alt={program.alt} fill sizes="(max-width: 760px) 100vw, 40vw" />
            </div>
            <div>
              <p className="kicker">{program.label}</p>
              <h2>{program.title}</h2>
              <p className="section-note">{program.description}</p>
              <Link href={program.href} className="underlink">
                {program.action}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
