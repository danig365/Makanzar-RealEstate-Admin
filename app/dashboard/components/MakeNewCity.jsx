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
import { 
    useCities, 
    useCreateCity, 
    useUpdateCity, 
    useDeleteCity 
} from "@/hooks/useCities";
import { Pencil, Trash2, Check, X } from "lucide-react";

const MakeNewCity = () => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [newCity, setNewCity] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("");
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [cityToDelete, setCityToDelete] = useState(null);

    // Fetch cities
    const { data: cities = [], isLoading } = useCities({ 
        search: debouncedSearch,
        pageSize: 100 // Increased to show more results
    });
    
    // Mutations
    const { mutate: createCity, isLoading: isCreating } = useCreateCity();
    const { mutate: updateCity, isLoading: isUpdating } = useUpdateCity();
    const { mutate: deleteCity, isLoading: isDeleting } = useDeleteCity();

    // Debounce search to reduce API calls
    useEffect(() => {
        const timer = setTimeout(() => {
            console.log('🔍 Search updated:', search);
            setDebouncedSearch(search);
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    // Handle create city
    const handleCreate = () => {
        if (!newCity.trim()) return;
        const cityData = {
            name: newCity,
            slug: newCity.toLowerCase().replace(/\s+/g, "-"),
        };
        createCity(cityData, {
            onSuccess: () => {
                setNewCity("");
            },
        });
    };

    // Handle edit mode toggle
    const handleEditClick = (city) => {
        setEditingId(city.id);
        setEditValue(city.name);
    };

    // Handle update city
    const handleUpdate = (id) => {
        if (!editValue.trim()) return;
        const cityData = {
            name: editValue,
            slug: editValue.toLowerCase().replace(/\s+/g, "-"),
        };
        updateCity(
            { id, cityData },
            {
                onSuccess: () => {
                    setEditingId(null);
                    setEditValue("");
                },
            }
        );
    };

    // Handle cancel edit
    const handleCancelEdit = () => {
        setEditingId(null);
        setEditValue("");
    };

    // Open delete confirmation
    const openDeleteDialog = (city) => {
        setCityToDelete(city);
        setDeleteDialogOpen(true);
    };

    // Handle delete city
    const handleDelete = () => {
        if (!cityToDelete) return;
        deleteCity(cityToDelete.id, {
            onSuccess: () => {
                setDeleteDialogOpen(false);
                setCityToDelete(null);
            },
        });
    };

    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline">Select / Create City</Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Find or Create City</DialogTitle>
                    </DialogHeader>

                    {/* City search */}
                    <Command shouldFilter={false}>
                        <CommandInput
                            placeholder="Search cities..."
                            value={search}
                            onValueChange={setSearch}
                        />
                        <CommandList>
                            {isLoading ? (
                                <CommandEmpty>Loading...</CommandEmpty>
                            ) : (
                                <>
                                    <CommandEmpty>No city found.</CommandEmpty>
                                    <CommandGroup heading="Cities">
                                        {cities?.data?.map((city) => (
                                            <CommandItem
                                                key={city.id}
                                                className="flex items-center justify-between gap-2"
                                            >
                                                {editingId === city.id ? (
                                                    // Edit mode
                                                    <div className="flex items-center gap-2 flex-1">
                                                        <Input
                                                            value={editValue}
                                                            onChange={(e) => setEditValue(e.target.value)}
                                                            className="h-8"
                                                            autoFocus
                                                            onKeyDown={(e) => {
                                                                if (e.key === "Enter") {
                                                                    handleUpdate(city.id);
                                                                } else if (e.key === "Escape") {
                                                                    handleCancelEdit();
                                                                }
                                                            }}
                                                        />
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8"
                                                            onClick={() => handleUpdate(city.id)}
                                                            disabled={isUpdating}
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
                                                        <span
                                                            className="flex-1 cursor-pointer"
                                                            onClick={() => {
                                                                setOpen(false);
                                                            }}
                                                        >
                                                            {city.name}
                                                        </span>
                                                        <div className="flex gap-1">
                                                            <Button
                                                                size="icon"
                                                                variant="ghost"
                                                                className="h-8 w-8"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleEditClick(city);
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
                                                                    openDeleteDialog(city);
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

                    {/* Create new city if not found */}
                    <div className="mt-4 space-y-2">
                        <Input
                            placeholder="Enter new city name..."
                            value={newCity}
                            onChange={(e) => setNewCity(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleCreate();
                                }
                            }}
                        />
                        <DialogFooter>
                            <Button onClick={handleCreate} disabled={isCreating}>
                                {isCreating ? "Creating..." : "Create City"}
                            </Button>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Delete confirmation dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Are you sure?</DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. This will permanently delete{" "}
                            <strong>{cityToDelete?.name}</strong> and may affect associated properties.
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
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Delete"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default MakeNewCity;