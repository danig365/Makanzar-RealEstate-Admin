"use client";
import React from "react";

const areaRanges = [
  { min: 0, max: 5, label: "Up to 5 Marla" },
  { min: 5, max: 10, label: "5 – 10 Marla" },
  { min: 10, max: 20, label: "10 – 20 Marla" },
  { min: 20, max: 40, label: "20 – 40 Marla" },
  { min: 40, max: 80, label: "40 Marla – 2 Kanal" },
  { min: 80, max: 200, label: "2 – 10 Kanal" },
  { min: 200, max: null, label: "Above 10 Kanal" },
];

export default function AreaDropdown({ selectedRange, setSelectedRange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-600">Area Range</label>
      <select
        value={selectedRange?.label || ""}
        onChange={(e) => {
          const range = areaRanges.find((r) => r.label === e.target.value);
          setSelectedRange(range);
        }}
        className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm"
      >
        <option value="">Any</option>
        {areaRanges.map((range) => (
          <option key={range.label} value={range.label}>
            {range.label}
          </option>
        ))}
      </select>
    </div>
  );
}
