import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import AccessibleAccordion from "@/components/AccessibleAccordion";
import Image from "next/image";
import Link from "next/link";
import { imageManifest } from "@/lib/imageManifest";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Forest Avenue BID's mission is to cultivate strong bonds between local businesses and the community we serve on Staten Island.",
};

// Source: forestavenuebid.com/about/ — verbatim copy
const bidFaqs = [
  {
    question: "What is a Business Improvement District (BID)?",
    // Source: forestavenuebid.com/about/ — "What is a BID?" section
    answer:
      "BIDs create vibrant, clean, and safe districts. They deliver services and improvements above and beyond those typically provided by the City. These services can include street cleaning and maintenance, public safety and hospitality, marketing and events, capital improvements, beautification, advocacy, and business development. BIDs help to brand their districts and market small businesses on their corridor. They facilitate networking among merchants, host community events, and advocate for improvements to the district. BIDs also serve as a liaison between local businesses and stakeholders and the City government. In doing so, BIDs provide a collective voice for the neighborhood and help inform City policy based on their unique local knowledge.",
  },
  {
    question: "Who is the Forest Avenue BID for?",
    // Source: forestavenuebid.com/about/ — "Our Operations" section
    answer:
      "The Forest Ave BID serves merchants and property owners from Hart Blvd to Broadway who choose to be part of a collaborative effort to provide services and sponsor special events. All services provided by the BID are the result of investment by the merchants and property owners within the BID.",
  },
  {
    question: "What services does the BID provide?",
    // Source: forestavenuebid.com/about/ — "Our Operations" list
    answer:
      "BID services include: Sidewalk and Gutter Litter Removal Service, Graffiti Removal, New Trash Receptacles, Advertising and Banners, Holiday Lights, Special Events, and Community Development.",
  },
  {
    question: "How is the Forest Avenue BID organized?",
    // Source: forestavenuebid.com/about/ — "About the BID" section
    answer:
      "The Forest Avenue District Management Association is a NYS registered 501(c)(3) not for profit organization. It is governed by a volunteer Board of Directors and a professional Executive Director.",
  },
  {
    question: "How can I get involved?",
    // Source: forestavenuebid.com/about/ — "Interested?" section
    answer:
      "Are you a business owner or property owner between Hart Blvd and Broadway and want to get involved in the Forest Ave BID? Get in touch with us — we'd love to hear from you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="District association"
        title="About the BID"
        subtitle="A shared investment in the businesses and public spaces between Hart Boulevard and Broadway."
        backgroundImageUrl={imageManifest.headerMurals.about}
      />
      <section className="frame home-section district-story">
        <div className="story-photo">
          <Image
            src="/photos/legacy/forest-ave-planter-volunteers.jpg"
            alt="Neighbors and volunteers gathered around a Forest Avenue planter"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </div>
        <div>
          <p className="kicker">Our mission</p>
          <h2>
            A district built <em>together.</em>
          </h2>
          <p className="section-note">
            Forest Avenue merchants and property owners pool their resources to care for the corridor and
            connect local businesses with the neighbors they serve.
          </p>
          <p className="section-note">
            The Forest Avenue District Management Association is a New York State registered 501(c)(3)
            nonprofit, governed by a volunteer board and a professional executive director.
          </p>
          <Link className="underlink" href="/team">
            Meet the team
          </Link>
        </div>
      </section>
      <section className="calendar-section">
        <div className="frame calendar-grid">
          <div>
            <SectionHeading eyebrow="District guide" title="How the BID works" />
            <Link className="underlink inline-block mt-6" href="/services">
              Explore our services
            </Link>
          </div>
          <AccessibleAccordion id="bid-faq" items={bidFaqs} />
        </div>
      </section>
      <section className="listing-callout">
        <div className="frame">
          <h2>Own a business on Forest Avenue?</h2>
          <Link className="pill solid" href="/contact">
            Get involved
          </Link>
        </div>
      </section>
    </>
  );
}
