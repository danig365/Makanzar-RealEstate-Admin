"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const OPTIONS = ["SALE", "RENT"];

export default function SaleRentRadio({ formData, setFormData }) {
    return (
        <RadioGroup
            value={formData.listingType}
            onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, listingType: value }))
            }
            className="flex gap-6"
        >
            {OPTIONS.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={option} />
                    <Label htmlFor={option}>{option}</Label>
                </div>
            ))}
        </RadioGroup>
    );
}
