"use client";

import { useState } from "react";

export default function Search() {
  const [currentLocation, setCurrentLocation] = useState("");
  const [destination, setDestination] = useState("");

  const handleSearch = () => {
    if (!currentLocation || !destination) {
      alert("Please enter both locations.");
      return;
    }

    alert(
      `Searching route from ${currentLocation} to ${destination}`
    );
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-5xl font-bold text-gray-900">
            Plan Your Journey
          </h2>

          <p className="mt-3 text-gray-600 text-lg">
            Compare Bus, Train, Flight and Car travel across India.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-3xl p-8 grid md:grid-cols-3 gap-6">

          <input
            type="text"
            placeholder="Current Location"
            value={currentLocation}
            onChange={(e) => setCurrentLocation(e.target.value)}
            className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-500"
          />

          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-500"
          />

          <button
            onClick={handleSearch}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl p-4 font-semibold transition"
          >
            Search Route
          </button>

        </div>
      </div>
    </section>
  );
}