"use client";

import { useMemo, useState } from "react";
import type { Business } from "@/lib/types";
import { normalizeCategory, NORMALIZED_CATEGORIES } from "@/lib/normalizeCategory";
import BusinessCard from "./BusinessCard";

const PAGE_SIZE = 24;
type SortMode = "name-asc" | "name-desc" | "category";

export default function BusinessSearch({ businesses }: { businesses: Business[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [letter, setLetter] = useState("");
  const [sort, setSort] = useState<SortMode>("name-asc");
  const [withImages, setWithImages] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const categories = NORMALIZED_CATEGORIES.filter((cat) =>
    businesses.some((b) => normalizeCategory(b.category) === cat),
  );
  const matches = useMemo(() => {
    const search = query.trim().toLowerCase();
    return businesses
      .filter((b) => {
        const group = normalizeCategory(b.category);
        return (
          (category === "All" || group === category) &&
          (!withImages || b.image) &&
          [b.name, b.address, b.category, group].some((text) => text?.toLowerCase().includes(search))
        );
      })
      .sort((a, b) => {
        if (sort === "name-desc") return b.name.localeCompare(a.name);
        if (sort === "category") {
          const groupOrder = normalizeCategory(a.category).localeCompare(normalizeCategory(b.category));
          if (groupOrder) return groupOrder;
        }
        return a.name.localeCompare(b.name);
      });
  }, [businesses, category, query, sort, withImages]);

  const letters = [...new Set(matches.map((b) => b.name[0].toUpperCase()))].sort();
  const results = letter ? matches.filter((b) => b.name[0].toUpperCase() === letter) : matches;
  const shown = results.slice(0, limit);
  const remaining = results.length - shown.length;

  function resetPage() {
    setLetter("");
    setLimit(PAGE_SIZE);
  }
  function clear() {
    setQuery("");
    setCategory("All");
    setWithImages(false);
    setSort("name-asc");
    resetPage();
  }

  return (
    <>
      <div className="directory-tools">
        <input
          type="search"
          aria-label="Search businesses"
          value={query}
          placeholder="Search by name, address, or category"
          onChange={(event) => {
            setQuery(event.target.value);
            resetPage();
          }}
        />
        <label>
          Sort
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortMode);
              setLimit(PAGE_SIZE);
            }}
          >
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
            <option value="category">Category</option>
          </select>
        </label>
      </div>
      <div className="category-list" role="group" aria-label="Filter by category">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            aria-pressed={category === cat}
            onClick={() => {
              setCategory(cat);
              resetPage();
            }}
          >
            {cat}
          </button>
        ))}
        <label>
          <input
            type="checkbox"
            checked={withImages}
            onChange={(event) => {
              setWithImages(event.target.checked);
              resetPage();
            }}
          />{" "}
          With photos or logos
        </label>
      </div>
      {letters.length > 1 && (
        <div className="alphabet" role="group" aria-label="Filter by first character">
          <button aria-pressed={!letter} onClick={resetPage}>
            All
          </button>
          {letters.map((initial) => (
            <button
              key={initial}
              aria-pressed={letter === initial}
              onClick={() => {
                setLetter(initial === letter ? "" : initial);
                setLimit(PAGE_SIZE);
              }}
            >
              {initial}
            </button>
          ))}
        </div>
      )}
      <div className="results-meta">
        <p role="status">
          Showing {shown.length} of {results.length} {results.length === 1 ? "business" : "businesses"}
        </p>
        {(query || withImages || letter || category !== "All" || sort !== "name-asc") && (
          <button className="underlink" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>
      {results.length === 0 && (
        <p className="section-note">
          No businesses match your search. Try a different name or clear the filters.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map((b) => (
          <BusinessCard key={b.slug} business={b} />
        ))}
      </div>
      {remaining > 0 && (
        <div className="cover-actions justify-center">
          <button className="pill solid" onClick={() => setLimit(limit + PAGE_SIZE)}>
            Show {Math.min(remaining, PAGE_SIZE)} more
          </button>
          {remaining > PAGE_SIZE && (
            <button className="underlink" onClick={() => setLimit(results.length)}>
              Show all {results.length}
            </button>
          )}
        </div>
      )}
    </>
  );
}
