"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AvenueLight from "./AvenueLight";

const scenes = [
  {
    image: "/photos/duffys-avenue.webp",
    title: "Duffy’s",
    address: "650 Forest Avenue",
    alt: "Brick storefronts and the tree-lined sidewalk outside Duffy’s",
    position: "center 53%",
  },
  {
    image: "/photos/panini-grill-avenue.webp",
    title: "Panini Grill",
    address: "538 Forest Avenue",
    alt: "Sunlit storefronts along Forest Avenue at Panini Grill",
    position: "center 48%",
  },
  {
    image: "/photos/legacy/gifted.jpg",
    title: "Gifted",
    address: "717 Forest Avenue",
    alt: "Blue balloons and outdoor displays at Gifted on Forest Avenue",
    position: "center 55%",
  },
];

export default function AvenueGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || !visible) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % scenes.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [index, paused, reducedMotion, visible]);

  const scene = scenes[index];
  function move(step: number) {
    setIndex((current) => (current + step + scenes.length) % scenes.length);
  }

  return (
    <section className="home-hero" aria-labelledby="avenue-title">
      <div className="avenue-scenes">
        {scenes.map((item, i) => (
          <Image
            key={item.image}
            src={item.image}
            alt={item.alt}
            aria-hidden={i !== index}
            style={{ objectPosition: item.position }}
            fill
            priority={i === 0}
            sizes="100vw"
          />
        ))}
        <AvenueLight />
      </div>
      <div className="cover-copy">
        <p className="cover-place">Staten Island, New York</p>
        <h1 id="avenue-title">Forest Avenue</h1>
        <p className="cover-description">Business Improvement District</p>
        <div className="cover-actions">
          <Link href="/our-businesses" className="pill butter">
            Explore businesses
          </Link>
          <Link href="/events" className="pill glass">
            District events
          </Link>
        </div>
      </div>
      <div className="frame photo-controls">
        <p aria-live={paused || reducedMotion ? "polite" : "off"} aria-atomic="true">
          <strong>{scene.title}</strong>
          <span>{scene.address}</span>
        </p>
        <div className="gallery-paging">
          {!reducedMotion && (
            <button onClick={() => setPaused((current) => !current)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
              {paused ? "▶" : "Ⅱ"}
            </button>
          )}
          <button onClick={() => { setPaused(true); move(-1); }} aria-label="Previous photograph">
            ‹
          </button>
          <div className="photo-progress" aria-hidden="true">
            {scenes.map((item, i) => (
              <i key={item.title} className={i === index ? "current" : ""} />
            ))}
          </div>
          <button onClick={() => { setPaused(true); move(1); }} aria-label="Next photograph">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
