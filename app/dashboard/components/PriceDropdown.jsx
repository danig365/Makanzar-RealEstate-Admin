"use client";
import React from "react";

const priceRanges = [
  { min: 0, max: 500000, label: "Up to 5 Lac" },
  { min: 500000, max: 1000000, label: "5 Lac – 10 Lac" },
  { min: 1000000, max: 2000000, label: "10 Lac – 20 Lac" },
  { min: 2000000, max: 5000000, label: "20 Lac – 50 Lac" },
  { min: 5000000, max: 10000000, label: "50 Lac – 1 Crore" },
  { min: 10000000, max: 20000000, label: "1 Crore – 2 Crore" },
  { min: 20000000, max: null, label: "Above 2 Crore" },
];

export default function PriceDropdown({ selectedRange, setSelectedRange }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-xs font-medium text-gray-600">Price Range</label>
      <select
        value={selectedRange?.label || ""}
        onChange={(e) => {
          const range = priceRanges.find((r) => r.label === e.target.value);
          setSelectedRange(range);
        }}
        className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-3 text-sm"
      >
        <option value="">Any</option>
        {priceRanges.map((range) => (
          <option key={range.label} value={range.label}>
            {range.label}
          </option>
        ))}
      </select>
    </div>
  );
}
