import Link from "next/link";
import { socialLinks } from "@/lib/socialLinks";

export default function Footer() {
  return (
    <footer className="district-footer">
      <div className="frame">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-name">
              Forest <em>Avenue</em>
            </Link>
            <p>
              Business Improvement District
              <br />
              Staten Island, New York
            </p>
          </div>
          <div>
            <h2 className="micro">Explore</h2>
            <Link href="/our-businesses">Directory</Link>
            <Link href="/map">District map</Link>
            <Link href="/events">Events</Link>
            <Link href="/services">Business support</Link>
          </div>
          <div>
            <h2 className="micro">The BID</h2>
            <Link href="/about">About the district</Link>
            <Link href="/team">Our team</Link>
            <Link href="/contact">Contact us</Link>
          </div>
          <div>
            <h2 className="micro">Visit &amp; connect</h2>
            <p>
              686 Forest Ave
              <br />
              Staten Island, NY 10310
            </p>
            <a href="tel:7188164775">718-816-4775</a>
            <a href="mailto:forestavebid@gmail.com">forestavebid@gmail.com</a>
            <div className="footer-social">
              {Object.entries(socialLinks.forestAveBid).map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                  {name === "youtube" ? "YouTube" : name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-credit">
          <span>© {new Date().getFullYear()} Forest Avenue BID</span>
          <a href="https://www.novusnyc.org/" target="_blank" rel="noopener noreferrer">
            Made by Novus
          </a>
        </div>
      </div>
    </footer>
  );
}
