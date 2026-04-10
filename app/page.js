"use client";

import { useState } from "react";
import cafes from "./data/cafes";
import CafeCard from "./components/CafeCard";

export default function Home() {
  const [noiseFilter, setNoiseFilter] = useState("All");
  const [wifiFilter, setWifiFilter] = useState("All");
  const [seatingFilter, setSeatingFilter] = useState("All");

  const filteredCafes = cafes.filter((cafe) => {
    const matchesNoise =
      noiseFilter === "All" || cafe.noise === noiseFilter;

    const matchesWifi =
      wifiFilter === "All" ||
      (wifiFilter === "Yes" && cafe.wifi) ||
      (wifiFilter === "No" && !cafe.wifi);

    const matchesSeating =
      seatingFilter === "All" ||
      (seatingFilter === "Yes" && cafe.seating) ||
      (seatingFilter === "No" && !cafe.seating);

    return matchesNoise && matchesWifi && matchesSeating;
  });

  return (
  <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">BrewSpot</h1>
<p className="mb-6 text-gray-600">
  Find your perfect coffee spot based on noise level, WiFi, and seating.
</p>

      <div className="border rounded-lg p-4 mb-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Filter by noise:</label>
          <select
            value={noiseFilter}
            onChange={(e) => setNoiseFilter(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">WiFi:</label>
          <select
            value={wifiFilter}
            onChange={(e) => setWifiFilter(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="All">All</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">Seating:</label>
          <select
            value={seatingFilter}
            onChange={(e) => setSeatingFilter(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="All">All</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>
      <button
  onClick={() => {
    setNoiseFilter("All");
    setWifiFilter("All");
    setSeatingFilter("All");
  }}
  className="mt-4 border px-4 py-2 rounded"
>
  Reset Filters
</button>

{filteredCafes.length > 0 ? (
  filteredCafes.map((cafe) => (
    <CafeCard key={cafe.id} cafe={cafe} />
  ))
) : (
  <p className="text-gray-600">No cafes match your selected filters.</p>
)}
    </main>
  );
}