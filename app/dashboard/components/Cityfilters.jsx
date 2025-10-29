"use client";

import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";


import { CITIES } from "@/constants/cities";
import { useCities } from "@/hooks/useCities";

// export const CITIES = [
//   { id: 1, name: "Abbottabad", province_id: 3 },
//   { id: 2, name: "Adilpur", province_id: 2 },
//   { id: 3, name: "Ahmadpur Sial", province_id: 1 },
//   { id: 4, name: "Ahmedpur East", province_id: 1 },
//   { id: 5, name: "Akora", province_id: 3 },
//   { id: 6, name: "Alik Ghund", province_id: 4 },
//   { id: 7, name: "Alipur Chatha", province_id: 1 },
// ];

export function Cityfilters({ setCityId, cityId }) {
    const [open, setOpen] = useState(false);


const { data: cities, isLoading } = useCities({pageSize:400});



    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className=" min-w-[180px] justify-between"
                >
                    {cityId
                        ? CITIES.find((city) => city.id === cityId)?.name
                        : "Select a city..."}
                    <ChevronsUpDown className="ml-2  shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className=" p-0">
                <Command>
                    <CommandInput placeholder="Search city..." />
                    <CommandList>
                        <CommandEmpty>No city found.</CommandEmpty>
                        <CommandGroup>
                            {CITIES.map((city) => (
                                <CommandItem
                                    key={city.id}
                                    value={city.id.toString()}
                                    onSelect={(currentValue) => {
                                        setCityId(
                                            Number(currentValue) === cityId ? "" : Number(currentValue)
                                        );
                                        setOpen(false);
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            cityId === city.id ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {city.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
