"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
    Search,
    MapPin,
    Building2,
    Menu,
    HomeIcon,
    Phone,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import PriceDropdown from "./PriceDropdown";
import AreaDropdown from "./AreaDropdown";
import { Cityfilters } from "./Cityfilters";


const propertyTypes = [
    "HOUSE",
    "APARTMENT",
    "PLOT",
    "COMMERCIAL",
    "FARMHOUSE",
    "UPPER_PORTION",
    "LOWER_PORTION",
];

const areaUnits = ["Marla", "Kanal", "Sqft"];



export default function Filter({ initialFilters = {}, onApply }) {
    const [moreFilters, setMoreFilters] = useState(false);
    const [q, setQ] = useState(initialFilters.q || "");
    const [cityId, setCityId] = useState(initialFilters.cityId || "");
    const [listingType, setListingType] = useState(initialFilters.listingType || "SALE");
    const [type, setType] = useState(initialFilters.type || "HOUSE");
    const [selectedPriceRange, setSelectedPriceRange] = useState(null);
    const [minPrice, setMinPrice] = useState(initialFilters.minPrice || "");
    const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || "");
    const [selectedAreaRange, setSelectedAreaRange] = useState(null);
    const [minAreaSize, setMinAreaSize] = useState(initialFilters.minAreaSize || "");
    const [maxAreaSize, setMaxAreaSize] = useState(initialFilters.maxAreaSize || "");
    const [areaUnit, setAreaUnit] = useState(initialFilters.areaUnit || "Marla");
    const [bedrooms, setBedrooms] = useState(initialFilters.bedrooms || "");
    const [bathrooms, setBathrooms] = useState(initialFilters.bathrooms || "");
    const [isNegotiable, setIsNegotiable] = useState(
        typeof initialFilters.isNegotiable === "boolean" ? initialFilters.isNegotiable : true
    );


    
    function handleApply(e) {
        e.preventDefault();
        const filters = {
            q: q || undefined,
            cityId: cityId || undefined,
            listingType,
            type,
            minPrice: selectedPriceRange?.min || undefined,
            maxPrice: selectedPriceRange?.max || undefined,
            minAreaSize: selectedAreaRange?.min || undefined,
            maxAreaSize: selectedAreaRange?.max || undefined,
            areaUnit,
            bedrooms,
            bathrooms,
            isNegotiable,
        };
        onApply && onApply(filters);
    }

    return (
        <form
            onSubmit={handleApply}
            className="bg-white dark:bg-gray-950 flex flex-col gap-4 backdrop-blur border border-gray-200 dark:border-gray-800 w-full rounded-xl shadow-md p-6"
        >

            <div className="flex w-full justify-between items-start" >
                {/* Listing Type Buttons */}
                <div className="flex gap-2">
                    {["SALE", "RENT"].map((lt) => (
                        <button
                            key={lt}
                            type="button"
                            onClick={() => setListingType(lt)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium border h-fit transition-all ${listingType === lt
                                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                                : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-700"
                                }`}
                        >
                            {lt}
                        </button>
                    ))}
                </div>
                {/* Property Type Dropdown */}
                <div className="flex gap-2 items-center" >
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Property Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="rounded-lg border border-gray-300 dark:border-gray-700 w-[120px] bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    >
                        {propertyTypes.map((pt) => (
                            <option key={pt} value={pt}>
                                {pt.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Search */}
            <div>
                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2 block">Search</label>
                <div className="flex items-center gap-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                    <Search className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="e.g. Corner 3 Marla, brand new, park facing"
                        className="w-full py-3 outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 text-sm bg-transparent text-gray-900 dark:text-gray-100"
                    />
                </div>
            </div>


            <div className="flex flex-wrap gap-3">
                {/* City Dropdown */}
                <div className="flex flex-col gap-2" >
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">City</label>
                    <Cityfilters setCityId={setCityId} cityId={cityId} />
                </div>
                {/* Price Range  */}
                <div>
                    <PriceDropdown
                        selectedRange={selectedPriceRange}
                        setSelectedRange={setSelectedPriceRange}
                    />
                </div>
                {/* Area Filter */}
                <div className="flex gap-2" >
                    <AreaDropdown
                        selectedRange={selectedAreaRange}
                        setSelectedRange={setSelectedAreaRange}
                    />
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Area type</label>
                        <select
                            value={areaUnit}
                            onChange={(e) => setAreaUnit(e.target.value)}
                            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-3 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                        >
                            {areaUnits.map((u) => (
                                <option key={u} value={u}>
                                    {u}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Bedrooms Dropdown */}
                <div className="flex flex-col gap-2" >
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Bedrooms</label>
                    <select
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-3 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    >
                        <option value="">Any</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Bathrooms Dropdown */}
                <div className="flex flex-col gap-2" >
                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Bathrooms</label>
                    <select
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-3 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    >
                        <option value="">Any</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>

            </div>

            {/* Negotiable Switch */}
            <div className="flex items-center gap-3 py-2">
                <Switch checked={isNegotiable} onCheckedChange={setIsNegotiable} />
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Negotiable</label>
            </div>


            {/* Submit */}
            <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 text-white px-4 py-3 text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
                <Search className="w-4 h-4" />
                Apply Filters
            </button>
        </form>
    );
}