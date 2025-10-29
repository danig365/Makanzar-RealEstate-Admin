import React, { useState, useEffect } from "react";
import { Plus, X } from "lucide-react"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AmenitiesInput({ setFormData, formData }) {
    const [amenityKeys, setAmenityKeys] = useState(formData.amenityKeys || []);
    const [currentInput, setCurrentInput] = useState("");

    // Sync local state with parent formData whenever it changes
    useEffect(() => {
        setFormData(prev => ({ ...prev, amenityKeys }));
    }, [amenityKeys]);

    const handleAdd = () => {
        if (currentInput.trim() === "") return;
        setAmenityKeys([...amenityKeys, currentInput.trim()]);
        setCurrentInput(""); 
    };

    const handleRemove = (index) => {
        const newKeys = amenityKeys.filter((_, i) => i !== index);
        setAmenityKeys(newKeys);
    };

    return (
        <div className="space-y-2 w-[447px]">
            <div className="overflow-hidden">
                <ul className="flex gap-2 pb-2 overflow-auto w-full">
                    {amenityKeys.map((key, index) => (
                        <li key={index} className="flex w-fit items-center rounded-2xl gap-2 border p-2">
                            <p>{key}</p>
                            <Button
                                variant="outline"
                                onClick={() => handleRemove(index)}
                                className="text-red-500 font-bold"
                            >
                                <X />
                            </Button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex items-center gap-2">
                <Input
                    type="text"
                    placeholder="Add amenity"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                />
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleAdd}
                    className="p-2 rounded flex items-center gap-1"
                >
                    <Plus size={16} /> Add
                </Button>
            </div>
        </div>
    );
}
