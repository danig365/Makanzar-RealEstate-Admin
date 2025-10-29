// "use client";

// import * as React from "react";
// import { Check, ChevronsUpDown } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import {
//     Command,
//     CommandEmpty,
//     CommandGroup,
//     CommandInput,
//     CommandItem,
//     CommandList,
// } from "@/components/ui/command";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { useAreas } from "@/hooks/useAreas";

// const AddAreas = ({ formData, setFormData, cityId }) => {
//     const [open, setOpen] = React.useState(false);
//     const [value, setValue] = React.useState(""); // selected area
//     const [search, setSearch] = React.useState("");
//     const [debouncedSearch, setDebouncedSearch] = React.useState("");
//     const [selectedArea, setSelectedArea] = React.useState(null); // store area object



//     // debounce search to reduce API calls
//     React.useEffect(() => {
//         const timer = setTimeout(() => setDebouncedSearch(search), 500);
//         return () => clearTimeout(timer);
//     }, [search]);


//     const { data: areas, isLoading } = useAreas({ q: debouncedSearch, cityId: cityId });



//     const handleSelect = (area) => {
//         setSelectedArea(area)
//         setValue(area);
//         setFormData({ ...formData, areaId: area.id }); // update parent form state
//         setOpen(false);
//     };

//     const Areas = areas || [];

//     return (
//         <Popover open={open} onOpenChange={setOpen}>
//             <PopoverTrigger asChild>
//                 <Button
//                     variant="outline"
//                     role="combobox"
//                     aria-expanded={open}
//                     className="w-[250px] justify-between"
//                 >
//                     {selectedArea?.name || "Select area..."} {/* display name */}
//                     <ChevronsUpDown className="opacity-50" />
//                 </Button>
//             </PopoverTrigger>

//             <PopoverContent className="w-[250px] p-0">
//                 <Command>
//                     <CommandInput
//                         placeholder="Search area..."
//                         value={search}
//                         onValueChange={(val) => setSearch(val)}
//                         className="h-9"
//                     />
//                     <CommandList>
//                         {isLoading && <CommandEmpty>Loading areas...</CommandEmpty>}
//                         {!isLoading && Areas.data?.length === 0 && <CommandEmpty>No area found.</CommandEmpty>}
//                         <CommandGroup>
//                             {Areas.data?.map((area) => (
//                                 <CommandItem
//                                     key={area.id}
//                                     value={area.id}
//                                     onSelect={() => handleSelect(area)} // pass full area object
//                                 >
//                                     {area.name}
//                                     <Check
//                                         className={cn(
//                                             "ml-auto",
//                                             selectedArea?.id === area.id ? "opacity-100" : "opacity-0"
//                                         )}
//                                     />
//                                 </CommandItem>
//                             ))}
//                         </CommandGroup>
//                     </CommandList>
//                 </Command>
//             </PopoverContent>
//         </Popover>

//     );
// };

// export default AddAreas;





"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAreas } from "@/hooks/useAreas";

const AddAreas = ({ formData, setFormData, cityId }) => {
    const [search, setSearch] = React.useState("");
    const [triggerSearch, setTriggerSearch] = React.useState(null); // trigger search on button click
    const [selectedArea, setSelectedArea] = React.useState(null);

    const { data: areas, isLoading } = useAreas({ q: triggerSearch, cityId });

    const handleSearch = () => {
        setTriggerSearch(search); // send search term to API
    };

    const handleSelect = (area) => {
        setSelectedArea(area);
        setFormData({ ...formData, areaId: area.id }); // update parent form
    };

    const Areas = areas || [];

    return (
        <div className="space-y-4">
            {/* Search section */}
            <div className="flex gap-2">
                <Input
                    placeholder="Search area..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-[200px]"
                />
                <Button onClick={handleSearch}>Search</Button>
            </div>

            {/* Results section */}
            <div className="border rounded-md p-3 max-h-60 overflow-y-auto">
                {isLoading && <p className="text-sm text-muted-foreground">Loading areas...</p>}

                {!isLoading && Areas.data?.length === 0 && (
                    <p className="text-sm text-muted-foreground">No area found.</p>
                )}

                {!isLoading &&
                    Areas.data?.map((area) => (
                        <div
                            key={area.id}
                            onClick={() => handleSelect(area)}
                            className={cn(
                                "flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-accent",
                                selectedArea?.id === area.id ? "bg-accent" : ""
                            )}
                        >
                            <span>{area.name}</span>
                            <Check
                                className={cn(
                                    "ml-2",
                                    selectedArea?.id === area.id ? "opacity-100" : "opacity-0"
                                )}
                            />
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default AddAreas;
