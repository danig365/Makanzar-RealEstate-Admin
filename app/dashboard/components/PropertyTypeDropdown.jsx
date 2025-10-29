"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PROPERTY_TYPES = [
    "HOUSE",
    "APARTMENT",
    "PLOT",
    "COMMERCIAL",
    "FARMHOUSE",
    "UPPER_PORTION",
    "LOWER_PORTION",
];

export default function PropertyTypeDropdown({ formData, setFormData }) {
    const handleSelect = (type) => {
        setFormData((prev) => ({
            ...prev,
            type,
        }));
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-[200px] justify-between">
                    {formData.type || "Select property type"}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Property Type</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {PROPERTY_TYPES.map((type) => (
                    <DropdownMenuItem key={type} onClick={() => handleSelect(type)}>
                        {type.replace("_", " ")}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
