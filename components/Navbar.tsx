"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { imageManifest } from "@/lib/imageManifest";

const links = [
  ["/our-businesses", "Directory"],
  ["/events", "Events"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/team", "Team"],
  ["/contact", "Contact"],
] as const;

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);
  return (
    <header className="masthead" data-scrolled={scrolled}>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <filter id="white-ink" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.7 -.7 -.7 1.9 0" />
        </filter>
      </svg>
      <div className="frame mast-row">
        <Link href="/" className="brand" aria-label="Forest Avenue BID home">
          <Image src={imageManifest.siteLogo} alt="" width={114} height={62} priority />
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/map" className="nav-map" aria-current={path === "/map" ? "page" : undefined}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15" />
          </svg>
          District map
        </Link>
      </div>
    </header>
  );
}
