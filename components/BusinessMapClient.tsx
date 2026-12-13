"use client";

import "leaflet/dist/leaflet.css";
import * as L from "leaflet";
import { hasDistrictPin, isForestAveBusiness } from "@/lib/districtMap";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Business } from "@/lib/types";
import {
  normalizeCategory,
  NORMALIZED_CATEGORIES,
  type NormalizedCategory,
} from "@/lib/normalizeCategory";

// This component must only ever be rendered client-side (via dynamic import).

interface Props {
  businesses: Business[];
  boundary: GeoJSON.FeatureCollection;
}

const FOREST_AVE_CENTER: [number, number] = [40.6301, -74.109];
const DEFAULT_ZOOM = 15;

const BUCKET_COLORS: Record<NormalizedCategory, string> = {
  "Food & Drink": "#f59e0b",
  Medical: "#22c55e",
  "Neighborhood Amenities": "#3b82f6",
  "Religious Institution": "#8b5cf6",
  Services: "#14b8a6",
  Shopping: "#f43f5e",
};

export default function BusinessMapClient({ businesses, boundary }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);
  const markerBySlugRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const requested = useSearchParams().get("business");
  const [legendOpen, setLegendOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [locationError, setLocationError] = useState(false);
  const [locating, setLocating] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const forestAveBusinesses = useMemo(
    () => businesses.filter((b) => isForestAveBusiness(b)),
    [businesses],
  );

  const categories = useMemo(
    () =>
      NORMALIZED_CATEGORIES.filter((category) =>
        forestAveBusinesses.some((b) => normalizeCategory(b.category) === category),
      ),
    [forestAveBusinesses],
  );

  // Sidebar list — filtered by normalised bucket + search
  const sidebarList = useMemo(() => {
    const q = query.toLowerCase().trim();
    return [...forestAveBusinesses]
      .filter((b) => {
        const catMatch =
          selectedCategory === "All" || normalizeCategory(b.category) === selectedCategory;
        const textMatch =
          !q ||
          b.name.toLowerCase().includes(q) ||
          b.address?.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q);
        return catMatch && textMatch;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [forestAveBusinesses, query, selectedCategory]);

  // Geocoded businesses (those with lat/lng) currently visible in the sidebar filter.
  const filteredGeocoded = useMemo(() => sidebarList.filter((b) => hasDistrictPin(b)), [sidebarList]);

  const geocodedCount = useMemo(
    () => forestAveBusinesses.filter((b) => hasDistrictPin(b)).length,
    [forestAveBusinesses],
  );

  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    const map = L.map(mapRef.current, {
      center: FOREST_AVE_CENTER,
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: true,
    });
    map.zoomControl.setPosition("bottomleft");
    leafletMapRef.current = map;
    // OpenStreetMap tiles (free, no key)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Use boundary geometry only for fit-bounds; hide outline/fill entirely.
    if (boundary) {
      const boundaryLayer = L.geoJSON(boundary as Parameters<typeof L.geoJSON>[0]);
      const bounds = boundaryLayer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [20, 20], animate: false });
      }
    }

    markerLayerRef.current = L.layerGroup().addTo(map);
    map.invalidateSize();

    setMapReady(true);

    return () => {
      leafletMapRef.current?.remove();
      markerLayerRef.current = null;
      leafletMapRef.current = null;
    };
  }, [boundary]);

  useEffect(() => {
    if (!mapReady || !markerLayerRef.current) return;

    markerLayerRef.current.clearLayers();
    markerBySlugRef.current.clear();

    const escapeHtml = (value: string) =>
      value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

    filteredGeocoded.forEach((b) => {
      if (b.lat == null || b.lng == null) return;
      const bucket = normalizeCategory(b.category);
      const color = BUCKET_COLORS[bucket];
      const circleMarker = L.circleMarker([b.lat, b.lng], {
        radius: 8,
        fillColor: color,
        color: "#fff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.98,
      });
      circleMarker.on("click", () => setActiveSlug(b.slug));

      const profileUrl = `/our-businesses/${encodeURIComponent(b.slug)}`;
      circleMarker.bindPopup(
        `<strong>${escapeHtml(b.name)}</strong><br/><span style="color:#5a5248;font-size:1em">${escapeHtml(b.category)}</span>${
          b.address ? `<br/><span style="font-size:1em">${escapeHtml(b.address)}</span>` : ""
        }${
          b.phone
            ? `<br/><a href="tel:${b.phone.replace(/\D/g, "")}" style="font-size:1em">${escapeHtml(b.phone)}</a>`
            : ""
        }${
          b.website
            ? `<br/><a href="${escapeHtml(b.website)}" target="_blank" rel="noopener noreferrer" style="font-size:1em;color:#3d7028">Open website</a>`
            : ""
        }<br/><a href="${profileUrl}" style="font-size:1em;color:#1f4f2c">View profile</a>`,
        { maxWidth: 230, autoPanPadding: [15, 15] },
      );

      markerLayerRef.current?.addLayer(circleMarker);
      markerBySlugRef.current.set(b.slug, circleMarker);
    });
  }, [filteredGeocoded, mapReady]);

  useEffect(() => {
    if (!mapReady || !requested) return;
    const match = forestAveBusinesses.find((b) => b.slug === requested && hasDistrictPin(b));
    if (match) setActiveSlug(match.slug);
  }, [requested, mapReady, forestAveBusinesses]);

  useEffect(() => {
    if (!activeSlug || !mapReady) return;
    const pin = markerBySlugRef.current.get(activeSlug);
    if (pin) {
      leafletMapRef.current?.setView(pin.getLatLng(), 17, { animate: false });
      pin.openPopup();
    }
  }, [activeSlug, mapReady]);

  // Keep map viewport focused on available pins when no specific business is active.
  useEffect(() => {
    if (!mapReady || !leafletMapRef.current || filteredGeocoded.length === 0 || activeSlug) return;
    const bounds = L.latLngBounds(
      filteredGeocoded.map((b) => [b.lat as number, b.lng as number] as [number, number]),
    );
    if (bounds.isValid()) {
      leafletMapRef.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 16, animate: false });
    }
  }, [filteredGeocoded, activeSlug, mapReady]);

  useEffect(() => {
    const onResize = () => leafletMapRef.current?.invalidateSize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Scroll active item into view in sidebar
  useEffect(() => {
    if (!activeSlug || !sidebarRef.current) return;
    const el = sidebarRef.current.querySelector(`[data-slug="${activeSlug}"]`) as HTMLElement | null;
    if (el)
      sidebarRef.current.scrollTop +=
        el.getBoundingClientRect().top - sidebarRef.current.getBoundingClientRect().top;
  }, [activeSlug]);

  const chipBase =
    "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors whitespace-nowrap";
  const chipActive = "bg-[var(--evergreen-700)] text-white border-[var(--evergreen-700)]";
  const chipInactive =
    "bg-white text-[var(--ink)] border-[var(--border)] hover:border-[var(--evergreen-700)] hover:text-[var(--evergreen-700)]";

  return (
    <div className="map-workspace flex flex-col lg:flex-row min-h-[72vh] lg:h-[calc(100dvh-10rem)] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full lg:w-80 xl:w-96 flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg)] flex-shrink-0 h-[24rem] lg:h-auto overflow-hidden">
        {/* Sidebar header */}
        <div className="map-filters p-4 border-b border-[var(--border)] flex-shrink-0">
          {/* Search */}
          <div className="relative mb-3">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--muted)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="search"
              placeholder="Search businesses…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveSlug(null);
              }}
              aria-label="Search businesses"
              className="w-full pl-8 pr-8 py-2 text-base rounded-lg border border-[var(--border)] bg-white placeholder-[var(--muted)] focus:outline-none focus:border-[var(--evergreen-400)] focus:ring-1 focus:ring-[var(--evergreen-400)]/20 transition"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setActiveSlug(null);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
                aria-label="Clear search"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
          <div className="mb-3 flex items-center gap-2">
            <button
              onClick={() => {
                if (!leafletMapRef.current) return;
                setLocationError(false);
                if (!navigator.geolocation) {
                  setLocationError(true);
                  return;
                }
                setLocating(true);
                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    const { latitude, longitude } = position.coords;
                    leafletMapRef.current?.setView([latitude, longitude], 16, {
                      animate: true,
                    });
                    setLocating(false);
                  },
                  () => {
                    setLocating(false);
                    setLocationError(true);
                  },
                  { enableHighAccuracy: true, timeout: 10000 },
                );
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-white hover:bg-[var(--wood-50)] transition-colors"
            >
              {locating ? "Locating…" : "Locate me"}
            </button>
            <button
              onClick={() => {
                if (!leafletMapRef.current) return;
                setActiveSlug(null);
                leafletMapRef.current.closePopup();
                if (filteredGeocoded.length > 0) {
                  const bounds = L.latLngBounds(
                    filteredGeocoded.map((b) => [b.lat as number, b.lng as number] as [number, number]),
                  );
                  if (bounds.isValid()) {
                    leafletMapRef.current?.fitBounds(bounds, {
                      padding: [36, 36],
                      maxZoom: 16,
                    });
                  }
                } else {
                  leafletMapRef.current.setView(FOREST_AVE_CENTER, DEFAULT_ZOOM, {
                    animate: true,
                  });
                }
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-white hover:bg-[var(--wood-50)] transition-colors"
            >
              Reset view
            </button>
          </div>
          {locationError && (
            <p role="status" className="mb-2 text-sm">
              Location unavailable. Search by address instead.
            </p>
          )}
          <div className="flex gap-1.5 flex-wrap" role="group" aria-label="Filter by category">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveSlug(null);
                }}
                className={`${chipBase} ${selectedCategory === cat ? chipActive : chipInactive}`}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Business list */}
        <div ref={sidebarRef} className="map-results flex-1 overflow-y-auto">
          {sidebarList.length === 0 ? (
            <p className="p-4 text-sm text-[var(--muted)]">No businesses match your search.</p>
          ) : (
            <ul role="list">
              {sidebarList.map((b) => (
                <li key={b.slug} className="border-b border-[var(--border)] pb-2">
                  <button
                    disabled={!hasDistrictPin(b)}
                    data-slug={b.slug}
                    onClick={() => {
                      setActiveSlug(b.slug);
                      if (activeSlug === b.slug) markerBySlugRef.current.get(b.slug)?.openPopup();
                    }}
                    className={`w-full text-left px-4 pt-3 pb-1 transition-colors ${
                      activeSlug === b.slug ? "bg-[var(--evergreen-50)]" : "hover:bg-[var(--wood-50)]"
                    }`}
                  >
                    <p className="font-medium text-sm text-[var(--ink)] leading-tight">{b.name}</p>
                    {/* Bucket prominent, raw category muted beneath */}
                    <p className="text-xs font-semibold text-[var(--evergreen-700)] mt-0.5">
                      {normalizeCategory(b.category)}
                    </p>
                    {b.address && (
                      <p className="text-xs text-[var(--muted)] mt-0.5 truncate">{b.address}</p>
                    )}
                    {!hasDistrictPin(b) && (
                      <p className="text-xs text-[var(--muted)] mt-1 italic">No map pin yet</p>
                    )}
                  </button>
                  <a
                    className="inline-block mx-4 text-sm underline underline-offset-2"
                    href={`/our-businesses/${b.slug}`}
                  >
                    View profile
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer count */}
        <div className="map-count p-3 border-t border-[var(--border)] flex-shrink-0 bg-white">
          <p className="text-xs text-[var(--muted)]">
            {sidebarList.length} of {forestAveBusinesses.length} businesses
            {geocodedCount > 0 && ` · ${filteredGeocoded.length} shown on map`}
          </p>
        </div>
      </aside>

      {/* Map panel */}
      <div className="map-pane flex-1 relative min-h-0">
        <div ref={mapRef} className="w-full h-full min-h-[320px]" aria-label="Business map" />
        {!mapReady && (
          <div className="absolute inset-0 bg-[var(--wood-50)] flex items-center justify-center text-sm text-[var(--muted)]">
            Loading map…
          </div>
        )}

        {/* Map legend */}
        <div className="absolute bottom-8 right-3 z-[1000]">
          {/* Mobile toggle */}
          <button
            className="lg:hidden mb-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 border border-[var(--border)] shadow-wood-sm text-xs font-semibold text-[var(--ink)]"
            onClick={() => setLegendOpen((v) => !v)}
            aria-expanded={legendOpen}
            aria-label="Toggle map legend"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
            Map Key
          </button>

          {/* Legend card — always visible on desktop, toggled on mobile */}
          <div
            className={`bg-white/95 backdrop-blur-sm rounded-xl shadow-wood-md border border-[var(--border)] p-3 w-44 ${
              legendOpen ? "block" : "hidden lg:block"
            }`}
            role="note"
            aria-label="Map legend"
          >
            <p className="text-xs font-bold text-[var(--ink)] mb-2 uppercase tracking-wide">Map Key</p>

            {/* Category buckets */}
            <ul className="space-y-1.5" role="list">
              {categories.map((cat) => (
                <li key={cat} className="flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-full flex-shrink-0"
                    style={{ background: BUCKET_COLORS[cat] }}
                    aria-hidden="true"
                  />
                  <span className="text-xs text-[var(--ink)] leading-tight">{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Geocoding notice — shown when no businesses are geocoded */}
        {mapReady && geocodedCount === 0 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] max-w-sm w-[calc(100%-2rem)]">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-wood-md border border-[var(--border)] p-4 text-center">
              <p className="text-sm font-medium text-[var(--ink)]">Business pins coming soon</p>
              <p className="text-xs text-[var(--muted)] mt-1">
                Browse the directory for addresses and directions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
