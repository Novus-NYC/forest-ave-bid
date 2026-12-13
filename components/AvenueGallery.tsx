"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
        <p aria-live="polite" aria-atomic="true">
          <strong>{scene.title}</strong>
          <span>{scene.address}</span>
        </p>
        <div className="gallery-paging">
          <button onClick={() => move(-1)} aria-label="Previous photograph">
            ‹
          </button>
          <div className="photo-progress" aria-hidden="true">
            {scenes.map((item, i) => (
              <i key={item.title} className={i === index ? "current" : ""} />
            ))}
          </div>
          <button onClick={() => move(1)} aria-label="Next photograph">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
