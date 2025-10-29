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
// import { useCities } from "@/hooks/useCities";

// const AddCities = ({ formData, setFormData }) => {
//     const [open, setOpen] = React.useState(false);
//     const [value, setValue] = React.useState(""); // selected city
//     const [search, setSearch] = React.useState("");
//     const [debouncedSearch, setDebouncedSearch] = React.useState("");
//     const [selectedCity, setSelectedCity] = React.useState(null); // store city object



//     // debounce search to reduce API calls
//     React.useEffect(() => {
//         const timer = setTimeout(() => setDebouncedSearch(search), 500);
//         return () => clearTimeout(timer);
//     }, [search]);

//     //   const { data: cities, isLoading } = useCities({ search: debouncedSearch });

//     const { data: cities, isLoading } = useCities({ search: debouncedSearch });



//     const handleSelect = (city) => {
//         setSelectedCity(city)
//         setValue(city);
//         setFormData({ ...formData, cityId: city.id }); // update parent form state
//         setOpen(false);
//     };

//     const Cities = cities || [];

//     return (
//         <Popover open={open} onOpenChange={setOpen}>
//             <PopoverTrigger asChild>
//                 <Button
//                     variant="outline"
//                     role="combobox"
//                     aria-expanded={open}
//                     className="w-[250px] justify-between"
//                 >
//                     {selectedCity?.name || "Select city..."} {/* display name */}
//                     <ChevronsUpDown className="opacity-50" />
//                 </Button>
//             </PopoverTrigger>

//             <PopoverContent className="w-[250px] p-0">
//                 <Command>
//                     <CommandInput
//                         placeholder="Search city..."
//                         value={search}
//                         onValueChange={(val) => setSearch(val)}
//                         className="h-9"
//                     />
//                     <CommandList>
//                         {isLoading && <CommandEmpty>Loading cities...</CommandEmpty>}
//                         {!isLoading && Cities.data?.length === 0 && <CommandEmpty>No city found.</CommandEmpty>}
//                         <CommandGroup>
//                             {Cities.data?.map((city) => (
//                                 <CommandItem
//                                     key={city.id}
//                                     value={city.id}
//                                     onSelect={() => handleSelect(city)} // pass full city object
//                                 >
//                                     {city.name}
//                                     <Check
//                                         className={cn(
//                                             "ml-auto",
//                                             selectedCity?.id === city.id ? "opacity-100" : "opacity-0"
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

// export default AddCities;








"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCities } from "@/hooks/useCities";

const AddCities = ({ formData, setFormData }) => {
  const [search, setSearch] = React.useState("");
  const [triggerSearch, setTriggerSearch] = React.useState(null); // to trigger API when button is clicked
  const [selectedCity, setSelectedCity] = React.useState(null);

  const { data: cities, isLoading } = useCities({ search: triggerSearch });

  const handleSearch = () => {
    setTriggerSearch(search); // update search term for API hook
  };

  const handleSelect = (city) => {
    setSelectedCity(city);
    setFormData({ ...formData, cityId: city.id });
  };

  const Cities = cities || [];

  return (
    <div className="space-y-4">
      {/* Search section */}
      <div className="flex gap-2">
        <Input
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[200px]"
        />
        <Button onClick={handleSearch}>Search</Button>
      </div>

      {/* Results section */}
      <div className="border rounded-md p-3 max-h-60 overflow-y-auto">
        {isLoading && <p className="text-sm text-muted-foreground">Loading cities...</p>}

        {!isLoading && Cities.data?.length === 0 && (
          <p className="text-sm text-muted-foreground">No city found.</p>
        )}

        {!isLoading &&
          Cities.data?.map((city) => (
            <div
              key={city.id}
              onClick={() => handleSelect(city)}
              className={cn(
                "flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-accent",
                selectedCity?.id === city.id ? "bg-accent" : ""
              )}
            >
              <span>{city.name}</span>
              <Check
                className={cn(
                  "ml-2",
                  selectedCity?.id === city.id ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default AddCities;
