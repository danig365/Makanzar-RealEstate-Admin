"use client"

import React, { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import UpdatePropertyDialog from "@/app/dashboard/components/UpdatePropertyDilog"
import { hardDeleteProperty, useHardDeleteProperty } from "@/hooks/useCreateProperty"


export const columns = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "title",
        header: "Title",
        cell: ({ row }) => <div className="capitalize">{row.getValue("title")}</div>,
    },
    {
        accessorKey: "price",
        header: "Price",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("price"))
            const formatted = new Intl.NumberFormat("en-PK", {
                style: "currency",
                currency: "PKR",
            }).format(amount)
            return <div className="text-right font-medium">{formatted}</div>
        },
    },
    {
        accessorKey: "bedrooms",
        header: "Bedrooms",
        cell: ({ row }) => <div>{row.getValue("bedrooms")}</div>,
    },
    {
        accessorKey: "bathrooms",
        header: "Bathrooms",
        cell: ({ row }) => <div>{row.getValue("bathrooms")}</div>,
    },
    {
        accessorKey: "areaSize",
        header: "Area",
        cell: ({ row }) =>
            <div>{row.getValue("areaSize")} {row.original.areaUnit}</div>,
    },
    {
        accessorKey: "city.name",
        header: "City",
        cell: ({ row }) => <div>{row.original.city.name}</div>,
    },
    {
        accessorKey: "owner.name",
        header: "Owner",
        cell: ({ row }) => <div>{row.original.owner.name}</div>,
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const property = row.original

            const [open, setOpen] = useState(false);
            const [openEdit, setOpenEdit] = useState(false);

            const hardDeleteMutation = useHardDeleteProperty();


            const handleDelete = (id) => {
                hardDeleteMutation.mutate(id);
            };



            return (
                <>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem
                                onClick={() => setOpen(true)}
                            >
                                View Details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => setOpenEdit(true)}
                            >update</DropdownMenuItem>
                            <DropdownMenuItem
                            variant="destructive"
                                onClick={() => handleDelete(property.id)}

                            >Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <PropertyDialog property={property} setOpen={setOpen} open={open} />
                    <UpdatePropertyDialog setOpenEdit={setOpenEdit} openEdit={openEdit} property={property} />


                </>

            )
        },
    },
]


export function DataTableDemo({ data }) {
    const [open, setOpen] = useState(false);
    const [sorting, setSorting] = useState([])
    const [columnFilters, setColumnFilters] = useState([])
    const [columnVisibility, setColumnVisibility] = useState({})
    const [rowSelection, setRowSelection] = useState({})

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    })

    return (
        <div className="w-full">
            <div className="overflow-hidden rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>



            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="text-muted-foreground flex-1 text-sm">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    )
}



function PropertyDialog({ property, setOpen, open }) {
    return (
        <div>
            {/* External button to control dialog */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{property.title}</DialogTitle>
                        <DialogDescription>
                            {property.description}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 mt-4">

                        <div className="flex justify-center items-center" >
                            <CarouselDemo images={property.images} />
                        </div>
                        {/* Basic Info */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <p><strong>Price:</strong> {property.price}</p>
                            <p><strong>Negotiable:</strong> {property.isNegotiable ? "Yes" : "No"}</p>
                            <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
                            <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
                            <p><strong>Area:</strong> {property.areaSize} {property.areaUnit}</p>
                            <p><strong>Facing:</strong> {property.featuresJson?.facing}</p>
                            <p><strong>Flooring:</strong> {property.featuresJson?.flooring}</p>
                            <p><strong>Status:</strong> {property.status}</p>
                        </div>

                        {/* Location */}
                        <div>
                            <h3 className="font-semibold">Location</h3>
                            <p>{property.addressLine}, {property.area?.name}, {property.city?.name}</p>
                            <p><strong>Lat:</strong> {property.latitude}, <strong>Lng:</strong> {property.longitude}</p>
                        </div>

                        {/* Amenities */}
                        <div>
                            <h3 className="font-semibold">Amenities</h3>
                            <ul className="list-disc ml-5">
                                {property.amenities?.map((a) => (
                                    <li key={a.amenityId}>{a.amenity.label}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h3 className="font-semibold">Contact</h3>
                            <p><strong>Name:</strong> {property.contactName}</p>
                            <p><strong>Email:</strong> {property.contactEmail}</p>
                            <p><strong>Phone:</strong> {property.contactPhone}</p>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button onClick={() => setOpen(false)} variant="secondary">
                            Close
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

export function CarouselDemo({ images }) {
    return (
        <Carousel className="w-full max-w-xs">
            <CarouselContent>
                {images.map((img) => (
                    <CarouselItem key={img.id}>
                        <div className="p-1">
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-6">
                                    <img
                                        src={img.imageUrl}
                                        alt={`Property ${img.propertyId}`}
                                        className="object-cover w-full h-full rounded-lg"
                                    />
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
}
