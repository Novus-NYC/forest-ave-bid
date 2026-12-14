import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import { imageManifest } from "@/lib/imageManifest";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the Forest Avenue BID's Board of Directors — business owners, property owners, city officials, and local leaders who guide the district.",
};

interface BoardMember {
  name: string;
  role: string;
  affiliation: string;
  photoSrc?: string;
  isOfficer?: boolean;
  isPublicOfficial?: boolean;
  isEmeritus?: boolean;
}

// Source: forestavenuebid.com/team/
const boardMembers: BoardMember[] = [
  // Officers
  {
    name: "Megan Coppola",
    role: "Chair",
    affiliation: "Owner of Beans and Leaves Cafe",
    photoSrc: "/photos/legacy/megan-coppola.webp",
    isOfficer: true,
  },
  {
    name: "Kim Beckett",
    role: "Vice Chair",
    affiliation: "Owner of Burrito Bar",
    photoSrc: "/photos/legacy/kim-beckett.webp",
    isOfficer: true,
  },
  {
    name: "Gary LiGreci",
    role: "Treasurer",
    affiliation: "Owner of LiGreci's Staaten",
    photoSrc: "/photos/legacy/gary-ligreci.jpg",
    isOfficer: true,
  },
  {
    name: "Laura Volsario",
    role: "Secretary",
    affiliation: "Owner of Gateway Arms Realty",
    photoSrc: "/photos/legacy/laura-volsario.jpg",
    isOfficer: true,
  },
  // Directors
  {
    name: "Donald Bentson",
    role: "Board Member",
    affiliation: "Owner of Bentson & Company",
    photoSrc: "/photos/legacy/donald-bentson.jpg",
  },
  {
    name: "Jean Daggan",
    role: "Board Member",
    affiliation: "Property Owner",
    photoSrc: "/photos/legacy/jean-daggan.png",
  },
  {
    name: "Rachel Fundaro",
    role: "Board Member",
    affiliation: "Paralegal at Thompson Law, PLLC",
    photoSrc: "/photos/legacy/thomson-law.png",
  },
  {
    name: "Andrea S. Morse, Esq.",
    role: "Board Member",
    affiliation: "Owner of Law Office of Andrea Morse",
    photoSrc: "/photos/legacy/andrea-morse.jpg",
  },
  {
    name: "Eddie Donovan",
    role: "Board Member",
    affiliation: "Owner of Duffy's",
    photoSrc: "/photos/legacy/duffys.png",
  },
  {
    name: "Christina Saez",
    role: "Board Member",
    affiliation: "Manager of Panini Grill",
    photoSrc: "/photos/legacy/panini-grill.png",
  },
  // Emeritus
  {
    name: "Vincent D'Antuono",
    role: "Board Member Emeritus",
    affiliation: "Owner of Pastosa Ravioli & Cheese Inc.",
    photoSrc: "/photos/legacy/pastosa.jpg",
    isEmeritus: true,
  },
  // Public officials
  {
    name: "Vito Fossella",
    role: "Borough President",
    affiliation: "Borough President of Staten Island",
    photoSrc: "/logos/gov/staten-island-borough-president.svg",
    isPublicOfficial: true,
  },
  {
    name: "Kamillah Hanks",
    role: "Councilwoman",
    affiliation: "Councilwoman",
    photoSrc: "/logos/gov/nyc-council.svg",
    isPublicOfficial: true,
  },
  {
    name: "Mark Levine",
    role: "Comptroller",
    affiliation: "NYC Comptroller",
    photoSrc: "/logos/gov/nyc-comptroller.svg",
    isPublicOfficial: true,
  },
  {
    name: "Zohran Mamdani",
    role: "NYC Mayor",
    affiliation: "NYC Mayor",
    photoSrc: "/logos/gov/nyc-mayor.svg",
    isPublicOfficial: true,
  },
];

// Source: forestavenuebid.com/team/
const staffMembers = [
  { name: "Nina Flores", title: "Executive Director", photoSrc: "/photos/legacy/nina-flores.jpg" },
];

const groups = [
  {
    title: "District staff",
    members: staffMembers.map((s) => ({
      name: s.name,
      role: s.title,
      affiliation: "",
      photoSrc: s.photoSrc,
    })),
  },
  { title: "Executive committee", members: boardMembers.filter((m) => m.isOfficer) },
  { title: "Board members", members: boardMembers.filter((m) => !m.isOfficer && !m.isPublicOfficial) },
  { title: "City & borough offices", members: boardMembers.filter((m) => m.isPublicOfficial) },
];

export default function TeamPage() {
  return (
    <>
      <Hero
        eyebrow="District leadership"
        title="Our team"
        subtitle="Meet the staff, merchants, property owners, and community representatives behind the Forest Avenue BID."
        backgroundImageUrl={imageManifest.headerMurals.about}
      />
      <div className="frame people-directory">
        {groups.map((group) => (
          <section key={group.title} className="people-group">
            <h2>{group.title}</h2>
            <div className="people-grid">
              {group.members.map((member) => (
                <article key={member.name} className="person">
                  {member.photoSrc && <Image src={member.photoSrc} alt="" width={90} height={90} />}
                  <div>
                    <p className="micro">{member.role}</p>
                    <h3>{member.name}</h3>
                    {member.affiliation && member.affiliation !== member.role && (
                      <p>{member.affiliation}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
