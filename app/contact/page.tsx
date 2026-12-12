import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { socialLinks } from "@/lib/socialLinks";
import { imageManifest } from "@/lib/imageManifest";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Forest Avenue BID. Email us at forestavebid@gmail.com or call 718-816-4775.",
};

// Source: forestavenuebid.com/contact/
const contactInfo = [
  {
    label: "Address",
    // Source: forestavenuebid.com/contact/
    value: "686 Forest Ave\nStaten Island, NY 10310",
    href: "https://maps.google.com/?q=686+Forest+Ave+Staten+Island+NY+10310",
    external: true,
  },
  {
    label: "Phone",
    // Source: forestavenuebid.com/contact/
    value: "718-816-4775",
    href: "tel:7188164775",
    external: false,
  },
  {
    label: "Email",
    // Source: forestavenuebid.com/contact/
    value: "forestavebid@gmail.com",
    href: "mailto:forestavebid@gmail.com",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Forest Avenue BID"
        title="Get in touch"
        subtitle="Contact the district office about business support, upcoming events, or a directory listing."
        backgroundImageUrl={imageManifest.headerMurals.contact}
      />
      <div className="frame contact-layout">
        <aside>
          <p className="kicker">District office</p>
          <h2>Contact details</h2>
          <dl className="contact-info">
            {contactInfo.map((info) => (
              <div key={info.label}>
                <dt className="micro">{info.label}</dt>
                <dd>
                  <a
                    href={info.href}
                    target={info.external ? "_blank" : undefined}
                    rel={info.external ? "noopener noreferrer" : undefined}
                  >
                    {info.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          {Object.entries(socialLinks).map(([org, links]) => (
            <div className="contact-social" key={org}>
              <p className="micro">{org === "siboc" ? "SIBOC" : "Forest Avenue BID"}</p>
              <div>
                {Object.entries(links).map(([label, href]) => (
                  <a
                    key={label}
                    className="underlink"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label === "youtube" ? "YouTube" : label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </aside>
        <section className="form-panel">
          <h2>Send a message</h2>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
