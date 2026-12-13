import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  primaryCta?: { label: string; href: string; download?: boolean };
}

export default function Hero({ eyebrow, title, subtitle, backgroundImageUrl, primaryCta }: HeroProps) {
  return (
    <header className="page-intro">
      <div className="frame page-intro-grid">
        <div>
          {eyebrow && <p className="kicker">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p className="intro-description">{subtitle}</p>}
          {primaryCta &&
            (primaryCta.download ? (
              <a href={primaryCta.href} download className="pill glass">
                {primaryCta.label}
              </a>
            ) : (
              <Link href={primaryCta.href} className="pill glass">
                {primaryCta.label}
              </Link>
            ))}
        </div>
        {backgroundImageUrl && (
          <div className="intro-photo">
            <Image src={backgroundImageUrl} alt="" fill sizes="(max-width: 640px) 1px, 27vw" />
          </div>
        )}
      </div>
    </header>
  );
}
