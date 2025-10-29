"use client";
import React, { useState } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { DataTableDemo } from "@/components/shared/DataTable"
import { useProperties } from "@/hooks/useProperties"
import Filter from "./components/Filter"
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Plus } from "lucide-react";


// Hooks 
import { useCreateProperty } from "@/hooks/useCreateProperty";


export function add() {
  addProduct()
}

const PAGE_SIZE = 100;

export default function Page() {

  const [openNew, setOpenNew] = useState(false);
  const [filters, setFilters] = useState({
    listingType: "SALE",
    type: "HOUSE",
    isNegotiable: true,
  });

  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useProperties({
    ...filters,
    page,
    pageSize: PAGE_SIZE,
    // sortBy: "createdAt",
    // sortDir: "desc",
    // includeDeleted: false,
    // hasCoords: true,
  });


  function addProduct() {
    setOpenNew(true)
  }


  const items = data?.items || [];

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)"
        }
      }>
      <AppSidebar variant="inset" setOpenNew={setOpenNew} openNew={openNew} />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              {/* <SectionCards /> */}
              {/* <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div> */}
              {/* <DataTable data={data} /> */}
              <div className="px-1 flex flex-col gap-4 sm:px-6" >
                <Filter
                  initialFilters={filters}
                  onApply={(f) => setFilters((prev) => ({ ...prev, ...f }))}
                />

                <div className="flex gap-2 overflow-auto justify-end" >
                  <div className="flex gap-2 overflow-auto" >

                    <MakeNewCity />

                    <MakeNewArea />

                    <Button variant={"outline"} size="lg" onClick={() => setOpenNew(true)} >
                      <Plus />
                      Add Property
                    </Button>
                  </div>
                </div>


                <DataTableDemo data={items} />

                <CreatePropertyDialog setOpenNew={setOpenNew} openNew={openNew} />

              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}


import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getAuthData } from "@/Utils/StorageHelper";
import UploadPhotoInput from "./components/UploadPhotoInput";
import AmenitiesInput from "./components/AmenitiesInput";
import AddCities from "./components/AddCities";
import MakeNewCity from "./components/MakeNewCity";
import PropertyTypeDropdown from "./components/PropertyTypeDropdown";
import SaleRentRadio from "./components/SaleRentRadio";
import { Switch } from "@/components/ui/switch"
import AddAreas from "./components/AddAreas";
import MakeNewArea from "./components/MakeNewArea";


const areaUnits = ["Marla", "Kanal", "Sqft"];

const CreatePropertyDialog = ({ setOpenNew, openNew }) => {
  const { mutate, isLoading } = useCreateProperty();
  const [preview, setPreview] = useState(null)
  // const { mutate: creatCityMutate, isLoading: creatCityIsLoading, isError, isSuccess, error } = useCreateCity();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    price: "",
    description: "",
    addressLine: "",
    bedrooms: 0,
    bathrooms: 0,
    areaSize: 0,
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    cityId: 0,
    areaId: 0,
    type: "",
    listingType: "SALE",
    status: "ACTIVE",
    areaUnit: "",
    images: [],
    isNegotiable: true,
    amenityKeys: []
  });

  const [selectedUnit, setSelectedUnit] = useState();


  const { user } = getAuthData()


  const numberFields = ["bedrooms", "bathrooms", "areaSize"];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: numberFields.includes(name) ? Number(value) : value,
    }));
  };


  const handleSelectAreaUnit = (unit) => {
    setSelectedUnit(unit);
    setFormData({ ...formData, areaUnit: unit });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // important

    const payload = {
      ...formData,
      slug: formData.title.toLowerCase().replace(/\s+/g, "-"),
      latitude: 31.5204,
      longitude: 74.3587,
      featuresJson: { facing: "East", flooring: "Tiles" },
      ownerId: user.id,
      publishedAt: new Date().toISOString(),
    };
    mutate(payload, {
      onSuccess: () => {
        setOpenNew(false);
        setFormData({
          title: "",
          slug: "",
          price: "",
          description: "",
          addressLine: "",
          bedrooms: "",
          bathrooms: "",
          areaSize: "",
          contactName: "",
          contactPhone: "",
          contactEmail: "",
          images: [],
          amenityKeys: []
        });
      },
    });
  };

  return (
    <Dialog open={openNew} onOpenChange={setOpenNew}>
      <DialogContent className="overflow-auto h-screen " >
        <DialogHeader>
          <DialogTitle>Create Property</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">



          <UploadPhotoInput formData={formData} setFormData={setFormData} />

          <SaleRentRadio formData={formData} setFormData={setFormData} />

          <div className="flex items-center space-x-2">
            <Switch
              id="isNegotiable"
              checked={formData.isNegotiable}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  isNegotiable: checked,
                }))
              }
            />
            <Label htmlFor="isNegotiable">
              {formData.isNegotiable ? "Negotiable" : "Fixed Price"}
            </Label>
          </div>

          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" value={formData.title} onChange={handleChange} />
          </div>

          <div>
            <Label htmlFor="price">Price</Label>
            <Input id="price" name="price" value={formData.price} onChange={handleChange} />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="addressLine">Address</Label>
            <Input
              id="addressLine"
              name="addressLine"
              value={formData.addressLine}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input
              id="bedrooms"
              name="bedrooms"
              type="number"
              value={formData.bedrooms}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Input
              id="bathrooms"
              name="bathrooms"
              type="number"
              value={formData.bathrooms}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-between items-end gap-2" >
            <div>
              <Label htmlFor="areaSize">Area Size</Label>
              <Input
                id="areaSize"
                name="areaSize"
                type="number"
                value={formData.areaSize}
                onChange={handleChange}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" >{selectedUnit || "Selected Unit"} <ChevronsUpDown /> </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {areaUnits.map((unit) => (
                  <DropdownMenuItem key={unit} onClick={() => handleSelectAreaUnit(unit)}>
                    {unit}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <PropertyTypeDropdown formData={formData} setFormData={setFormData} />

          <div>
            <Label htmlFor="contactName">Contact Name</Label>
            <Input
              id="contactName"
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="contactPhone">Contact Phone</Label>
            <Input
              id="contactPhone"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input
              id="contactEmail"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
            />
          </div>

          <AmenitiesInput setFormData={setFormData} formData={formData} />

          <AddCities setFormData={setFormData} formData={formData} />

          {formData.cityId && <AddAreas setFormData={setFormData} formData={formData} cityId={formData.cityId} />}


          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpenNew(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>

      </DialogContent>
    </Dialog>
  );
};




