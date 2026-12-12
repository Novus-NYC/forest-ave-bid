import type { Metadata } from "next";
import { readFileSync } from "fs";
import path from "path";
import Link from "next/link";
import { getAllBusinesses } from "@/lib/businesses";
import MapWrapper from "@/components/MapWrapper";

export const metadata: Metadata = {
  title: "District map",
  description: "Find Forest Avenue businesses between Hart Boulevard and Broadway on Staten Island.",
};

export default function MapPage() {
  const boundary = JSON.parse(
    readFileSync(path.join(process.cwd(), "content", "bid-boundary.geojson"), "utf8"),
  ) as GeoJSON.FeatureCollection;

  return (
    <>
      <div className="map-heading">
        <h1>District map</h1>
        <Link className="pill glass" href="/our-businesses">
          Full directory
        </Link>
      </div>
      <MapWrapper businesses={getAllBusinesses()} boundary={boundary} />
    </>
  );
}
