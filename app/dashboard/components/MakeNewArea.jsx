// "use client";

// import React, { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
//     DialogFooter,
// } from "@/components/ui/dialog";
// import {
//     Command,
//     CommandEmpty,
//     CommandGroup,
//     CommandInput,
//     CommandItem,
//     CommandList,
// } from "@/components/ui/command";
// import { Input } from "@/components/ui/input";
// import { useCities, useCreateCity } from "@/hooks/useCities";



// const MakeNewArea = () => {
//     const [open, setOpen] = useState(false);
//     const [search, setSearch] = useState("");
//     const [newCity, setNewCity] = useState("");
//     const [debouncedSearch, setDebouncedSearch] = useState("");

//     // fetch cities
//     const { data: areas, isLoading: isLoadingAreas } = useAreas({ q: debouncedSearch, cityId: cityId });



//     // debounce search to reduce API calls
//     useEffect(() => {
//         const timer = setTimeout(() => setDebouncedSearch(search), 500);
//         return () => clearTimeout(timer);
//     }, [search]);



//     const { data: cities = [], isLoading } = useCities({ search: debouncedSearch });




//     const handleCreate = () => {
//         if (!newCity.trim()) return;
//         const cityData = {
//             name: newCity,
//             slug: newCity.toLowerCase().replace(/\s+/g, "-"),
//         };
//         createCity(cityData, {
//             onSuccess: () => {
//                 setNewCity("");
//                 setOpen(false);
//             },
//         });
//     };

//     return (
//         <Dialog open={open} onOpenChange={setOpen}>
//             <DialogTrigger asChild>
//                 <Button variant="outline">Select / Create City</Button>
//             </DialogTrigger>
//             <DialogContent>
//                 <DialogHeader>
//                     <DialogTitle>Find or Create City</DialogTitle>
//                 </DialogHeader>

//                 {/* City search */}
//                 <Command>
//                     <CommandInput
//                         placeholder="Search cities..."
//                         value={search}
//                         onValueChange={setSearch}
//                     />
//                     <CommandList>
//                         {isLoading ? (
//                             <CommandEmpty>Loading...</CommandEmpty>
//                         ) : (
//                             <>
//                                 <CommandEmpty>No city found.</CommandEmpty>
//                                 <CommandGroup heading="Cities">
//                                     {cities?.data?.map((city) => (
//                                         <CommandItem
//                                             key={city.id}
//                                             onSelect={() => {
//                                                 setOpen(false);
//                                             }}
//                                         >
//                                             {city.name}
//                                         </CommandItem>
//                                     ))}
//                                 </CommandGroup>
//                             </>
//                         )}
//                     </CommandList>
//                 </Command>

//                 {/* Create new city if not found */}
//                 <div className="mt-4 space-y-2">
//                     <Input
//                         placeholder="Enter new city name..."
//                         value={newCity}
//                         onChange={(e) => setNewCity(e.target.value)}
//                     />
//                     <DialogFooter>
//                         <Button onClick={handleCreate} disabled={isCreating}>
//                             {isCreating ? "Creating..." : "Create City"}
//                         </Button>
//                     </DialogFooter>
//                 </div>
//             </DialogContent>
//         </Dialog>
//     );
// };

// export default MakeNewArea;



"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogDescription,
} from "@/components/ui/dialog";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { useCities, useCreateCity } from "@/hooks/useCities";
import { useAreas, useCreateArea, useUpdateArea, useDeleteArea } from "@/hooks/useAreas";
import { Pencil, Trash2, Check, X } from "lucide-react";

const MakeNewArea = () => {
    const [open, setOpen] = useState(false);

    // city states
    const [searchCity, setSearchCity] = useState("");
    const [debouncedCity, setDebouncedCity] = useState("");
    const [selectedCity, setSelectedCity] = useState(null);
    const [newCity, setNewCity] = useState("");

    // area states
    const [searchArea, setSearchArea] = useState("");
    const [debouncedArea, setDebouncedArea] = useState("");
    const [newArea, setNewArea] = useState("");
    const [editingAreaId, setEditingAreaId] = useState(null);
    const [editAreaValue, setEditAreaValue] = useState("");
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [areaToDelete, setAreaToDelete] = useState(null);

    // debounce for API calls
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedCity(searchCity), 500);
        return () => clearTimeout(timer);
    }, [searchCity]);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedArea(searchArea), 500);
        return () => clearTimeout(timer);
    }, [searchArea]);

    // cities hook
    const { data: cities = [], isLoading: isLoadingCities } = useCities({
        search: debouncedCity,
        pageSize: 100,
    });
    const { mutate: createCity, isLoading: isCreatingCity } = useCreateCity();

    // areas hook (only when city selected)
    const { data: areas = [], isLoading: isLoadingAreas } = useAreas(
        selectedCity ? { q: debouncedArea, cityId: selectedCity.id, pageSize: 100 } : {},
        { enabled: !!selectedCity }
    );
    const { mutate: createArea, isLoading: isCreatingArea } = useCreateArea();
    const { mutate: updateArea, isLoading: isUpdatingArea } = useUpdateArea();
    const { mutate: deleteArea, isLoading: isDeletingArea } = useDeleteArea();

    // create new city
    const handleCreateCity = () => {
        if (!newCity.trim()) return;
        createCity(
            {
                name: newCity,
                slug: newCity.toLowerCase().replace(/\s+/g, "-"),
            },
            {
                onSuccess: (data) => {
                    setSelectedCity(data);
                    setNewCity("");
                },
            }
        );
    };

    // create new area
    const handleCreateArea = () => {
        if (!newArea.trim() || !selectedCity) return;
        createArea(
            {
                name: newArea,
                slug: newArea.toLowerCase().replace(/\s+/g, "-"),
                cityId: selectedCity.id,
            },
            {
                onSuccess: () => {
                    setNewArea("");
                },
            }
        );
    };

    // handle edit mode toggle
    const handleEditClick = (area) => {
        setEditingAreaId(area.id);
        setEditAreaValue(area.name);
    };

    // handle update area
    const handleUpdateArea = (id) => {
        if (!editAreaValue.trim()) return;
        const areaData = {
            name: editAreaValue,
            slug: editAreaValue.toLowerCase().replace(/\s+/g, "-"),
        };
        updateArea(
            { id, areaData },
            {
                onSuccess: () => {
                    setEditingAreaId(null);
                    setEditAreaValue("");
                },
            }
        );
    };

    // handle cancel edit
    const handleCancelEdit = () => {
        setEditingAreaId(null);
        setEditAreaValue("");
    };

    // open delete confirmation
    const openDeleteDialog = (area) => {
        setAreaToDelete(area);
        setDeleteDialogOpen(true);
    };

    // handle delete area
    const handleDeleteArea = () => {
        if (!areaToDelete) return;
        deleteArea(areaToDelete.id, {
            onSuccess: () => {
                setDeleteDialogOpen(false);
                setAreaToDelete(null);
            },
        });
    };

    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline">Select / Create City & Area</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {selectedCity ? `Manage Areas in ${selectedCity.name}` : "Select a City"}
                        </DialogTitle>
                    </DialogHeader>

                    {/* City search */}
                    <Command shouldFilter={false}>
                        <CommandInput
                            placeholder="Search cities..."
                            value={searchCity}
                            onValueChange={setSearchCity}
                        />
                        <CommandList>
                            {isLoadingCities ? (
                                <CommandEmpty>Loading...</CommandEmpty>
                            ) : (
                                <>
                                    <CommandEmpty>No city found.</CommandEmpty>
                                    <CommandGroup heading="Cities">
                                        {cities?.data?.map((city) => (
                                            <CommandItem
                                                key={city.id}
                                                onSelect={() => setSelectedCity(city)}
                                            >
                                                {city.name}
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                </>
                            )}
                        </CommandList>
                    </Command>

                    {/* Create new city */}
                    <div className="mt-4 space-y-2">
                        <Input
                            placeholder="Enter new city name..."
                            value={newCity}
                            onChange={(e) => setNewCity(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleCreateCity();
                                }
                            }}
                        />
                        <DialogFooter>
                            <Button onClick={handleCreateCity} disabled={isCreatingCity}>
                                {isCreatingCity ? "Creating..." : "Create City"}
                            </Button>
                        </DialogFooter>
                    </div>

                    {/* Area section (only if city is selected) */}
                    {selectedCity && (
                        <>
                            <div className="border-t pt-4 mt-4">
                                <Command shouldFilter={false}>
                                    <CommandInput
                                        placeholder={`Search areas in ${selectedCity.name}...`}
                                        value={searchArea}
                                        onValueChange={setSearchArea}
                                    />
                                    <CommandList>
                                        {isLoadingAreas ? (
                                            <CommandEmpty>Loading...</CommandEmpty>
                                        ) : (
                                            <>
                                                <CommandEmpty>No area found.</CommandEmpty>
                                                <CommandGroup heading="Areas">
                                                    {areas?.data?.map((area) => (
                                                        <CommandItem
                                                            key={area.id}
                                                            className="flex items-center justify-between gap-2"
                                                        >
                                                            {editingAreaId === area.id ? (
                                                                // Edit mode
                                                                <div className="flex items-center gap-2 flex-1">
                                                                    <Input
                                                                        value={editAreaValue}
                                                                        onChange={(e) => setEditAreaValue(e.target.value)}
                                                                        className="h-8"
                                                                        autoFocus
                                                                        onKeyDown={(e) => {
                                                                            if (e.key === "Enter") {
                                                                                handleUpdateArea(area.id);
                                                                            } else if (e.key === "Escape") {
                                                                                handleCancelEdit();
                                                                            }
                                                                        }}
                                                                    />
                                                                    <Button
                                                                        size="icon"
                                                                        variant="ghost"
                                                                        className="h-8 w-8"
                                                                        onClick={() => handleUpdateArea(area.id)}
                                                                        disabled={isUpdatingArea}
                                                                    >
                                                                        <Check className="h-4 w-4 text-green-600" />
                                                                    </Button>
                                                                    <Button
                                                                        size="icon"
                                                                        variant="ghost"
                                                                        className="h-8 w-8"
                                                                        onClick={handleCancelEdit}
                                                                    >
                                                                        <X className="h-4 w-4 text-red-600" />
                                                                    </Button>
                                                                </div>
                                                            ) : (
                                                                // View mode
                                                                <>
                                                                    <span className="flex-1">{area.name}</span>
                                                                    <div className="flex gap-1">
                                                                        <Button
                                                                            size="icon"
                                                                            variant="ghost"
                                                                            className="h-8 w-8"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                handleEditClick(area);
                                                                            }}
                                                                        >
                                                                            <Pencil className="h-4 w-4 text-blue-600" />
                                                                        </Button>
                                                                        <Button
                                                                            size="icon"
                                                                            variant="ghost"
                                                                            className="h-8 w-8"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                openDeleteDialog(area);
                                                                            }}
                                                                        >
                                                                            <Trash2 className="h-4 w-4 text-red-600" />
                                                                        </Button>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </>
                                        )}
                                    </CommandList>
                                </Command>

                                {/* Create new area */}
                                <div className="mt-4 space-y-2">
                                    <Input
                                        placeholder="Enter new area name..."
                                        value={newArea}
                                        onChange={(e) => setNewArea(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleCreateArea();
                                            }
                                        }}
                                    />
                                    <DialogFooter>
                                        <Button onClick={handleCreateArea} disabled={isCreatingArea}>
                                            {isCreatingArea ? "Creating..." : "Create Area"}
                                        </Button>
                                    </DialogFooter>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>

            {/* Delete confirmation dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Are you sure?</DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. This will permanently delete{" "}
                            <strong>{areaToDelete?.name}</strong> and may affect associated properties.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2">
                        <Button
                            variant="outline"
                            onClick={() => setDeleteDialogOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDeleteArea}
                            disabled={isDeletingArea}
                        >
                            {isDeletingArea ? "Deleting..." : "Delete"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default MakeNewArea;