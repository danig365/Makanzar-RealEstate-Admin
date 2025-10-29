// "use client";

// import React, { useState, useEffect } from "react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { Switch } from "@/components/ui/switch";
// import { ChevronsUpDown } from "lucide-react";
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/ui/dropdown-menu";

// import UploadPhotoInput from "./UploadPhotoInput";
// import AddCities from "./AddCities";
// import AddAreas from "./AddAreas";
// import PropertyTypeDropdown from "./PropertyTypeDropdown";
// import SaleRentRadio from "./SaleRentRadio";

// import { getAuthData } from "@/Utils/StorageHelper";
// import { useUpdateProperty } from "@/hooks/useProperties";

// const areaUnits = ["Marla", "Kanal", "Sqft"];

// const UpdatePropertyDialog = ({ openEdit, setOpenEdit, property }) => {
//   const { mutate: updatePropertyMutate, isLoading } = useUpdateProperty();
//   const { user } = getAuthData();

//   console.log("property", property);


//   // ✅ prefill form with property data
//   const [formData, setFormData] = useState(property || {});
//   const [selectedUnit, setSelectedUnit] = useState(property?.areaUnit || "");

//   useEffect(() => {
//     if (property) {
//       setFormData(property);
//       setSelectedUnit(property.areaUnit || "");
//     }
//   }, [property]);

//   const numberFields = ["bedrooms", "bathrooms", "areaSize"];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: numberFields.includes(name) ? Number(value) : value,
//     }));
//   };

//   const handleSelectAreaUnit = (unit) => {
//     setSelectedUnit(unit);
//     setFormData((prev) => ({ ...prev, areaUnit: unit }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const payload = {
//       ...formData,
//       slug: formData.title.toLowerCase().replace(/\s+/g, "-"),
//       ownerId: user.id,
//       publishedAt: formData.publishedAt || new Date().toISOString(),
//       featuresJson: formData.featuresJson || { facing: "East", flooring: "Tiles" },
//       latitude: formData.latitude || 31.5204,
//       longitude: formData.longitude || 74.3587,
//     };

//     updatePropertyMutate(
//       { id: property.id, propertyData: payload },
//       {
//         onSuccess: (res) => {
//           console.log("✅ Property updated", res);
//           setOpenEdit(false);
//         },
//         onError: (err) => {
//           console.error("❌ Update failed", err);
//         },
//       }
//     );
//   };

//   return (
//     <Dialog open={openEdit} onOpenChange={setOpenEdit}>
//       <DialogContent className="overflow-auto h-screen">
//         <DialogHeader>
//           <DialogTitle>Update Property</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <UploadPhotoInput formData={formData} setFormData={setFormData} />

//           <SaleRentRadio formData={formData} setFormData={setFormData} />

//           <div className="flex items-center space-x-2">
//             <Switch
//               id="isNegotiable"
//               checked={formData.isNegotiable}
//               onCheckedChange={(checked) =>
//                 setFormData((prev) => ({ ...prev, isNegotiable: checked }))
//               }
//             />
//             <Label htmlFor="isNegotiable">
//               {formData.isNegotiable ? "Negotiable" : "Fixed Price"}
//             </Label>
//           </div>

//           <div>
//             <Label htmlFor="title">Title</Label>
//             <Input id="title" name="title" value={formData.title || ""} onChange={handleChange} />
//           </div>

//           <div>
//             <Label htmlFor="price">Price</Label>
//             <Input id="price" name="price" value={formData.price || ""} onChange={handleChange} />
//           </div>

//           <div>
//             <Label htmlFor="description">Description</Label>
//             <Textarea
//               id="description"
//               name="description"
//               rows={3}
//               value={formData.description || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <Label htmlFor="addressLine">Address</Label>
//             <Input
//               id="addressLine"
//               name="addressLine"
//               value={formData.addressLine || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <Label htmlFor="bedrooms">Bedrooms</Label>
//             <Input
//               id="bedrooms"
//               name="bedrooms"
//               type="number"
//               value={formData.bedrooms || 0}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <Label htmlFor="bathrooms">Bathrooms</Label>
//             <Input
//               id="bathrooms"
//               name="bathrooms"
//               type="number"
//               value={formData.bathrooms || 0}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="flex justify-between items-end gap-2">
//             <div>
//               <Label htmlFor="areaSize">Area Size</Label>
//               <Input
//                 id="areaSize"
//                 name="areaSize"
//                 type="number"
//                 value={formData.areaSize || 0}
//                 onChange={handleChange}
//               />
//             </div>
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline">
//                   {selectedUnit || "Select Unit"} <ChevronsUpDown />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent>
//                 {areaUnits.map((unit) => (
//                   <DropdownMenuItem key={unit} onClick={() => handleSelectAreaUnit(unit)}>
//                     {unit}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </div>

//           <PropertyTypeDropdown formData={formData} setFormData={setFormData} />

//           <div>
//             <Label htmlFor="contactName">Contact Name</Label>
//             <Input
//               id="contactName"
//               name="contactName"
//               value={formData.contactName || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <Label htmlFor="contactPhone">Contact Phone</Label>
//             <Input
//               id="contactPhone"
//               name="contactPhone"
//               value={formData.contactPhone || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <div>
//             <Label htmlFor="contactEmail">Contact Email</Label>
//             <Input
//               id="contactEmail"
//               name="contactEmail"
//               value={formData.contactEmail || ""}
//               onChange={handleChange}
//             />
//           </div>

//           <AmenitiesInput setFormData={setFormData} formData={formData} />

//           <AddCities setFormData={setFormData} formData={formData} />
//           {formData.cityId && (
//             <AddAreas setFormData={setFormData} formData={formData} cityId={formData.cityId} />
//           )}

//           <DialogFooter>
//             <Button type="button" variant="outline" onClick={() => setOpenEdit(false)}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isLoading}>
//               {isLoading ? "Updating..." : "Update"}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default UpdatePropertyDialog;







// import { Plus, X } from "lucide-react";
// function AmenitiesInput({ setFormData, formData }) {
//   // ✅ Initialize with amenities from API (id, key, label)
//   const [amenities, setAmenities] = useState(
//     formData.amenities
//   );

//   const [currentInput, setCurrentInput] = useState("");

//   // ✅ Sync local state with parent formData
//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       amenityKeys: formData.amenities.map((a) => a.amenity.key),
//     }));
//   }, [amenities, setFormData]);

//   const handleAdd = () => {
//     if (currentInput.trim() === "") return;

//     const newAmenity = {
//       id: Date.now(), // temporary until backend returns real id
//       key: currentInput.trim().toLowerCase().replace(/\s+/g, "-"),
//       label: currentInput.trim(),
//     };

//     setAmenities((prev) => [...prev, newAmenity]);
//     setCurrentInput("");
//   };

//   const handleRemove = (id) => {
//     setAmenities((prev) => prev.filter((a) => a.id !== id));
//   };

//   return (
//     <div className="space-y-3">
//       <label className="font-medium">Amenities</label>

//       <div className="overflow-hidden">
//         <ul className="flex flex-wrap gap-2 pb-2">
//           {amenities.map((a) => (
//             <li
//               key={a.id}
//               className="flex items-center rounded-full border px-3 py-1 text-sm bg-gray-50"
//             >
//               <span>{a.label}</span>
//               <button
//                 type="button"
//                 onClick={() => handleRemove(a.id)}
//                 className="ml-2 text-red-500 hover:text-red-700"
//               >
//                 <X size={14} />
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="flex items-center gap-2">
//         <Input
//           type="text"
//           placeholder="Add amenity"
//           value={currentInput}
//           onChange={(e) => setCurrentInput(e.target.value)}
//         />
//         <Button type="button" variant="outline" onClick={handleAdd}>
//           <Plus size={16} /> Add
//         </Button>
//       </div>
//     </div>
//   );
// }





"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ChevronsUpDown, Plus, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import UploadPhotoInput from "./UploadPhotoInput";
import AddCities from "./AddCities";
import AddAreas from "./AddAreas";
import PropertyTypeDropdown from "./PropertyTypeDropdown";
import SaleRentRadio from "./SaleRentRadio";

import { getAuthData } from "@/Utils/StorageHelper";
import { useUpdateProperty } from "@/hooks/useProperties";

const areaUnits = ["Marla", "Kanal", "Sqft"];

/* ---------------- AMENITIES INPUT ---------------- */
// function AmenitiesInput({ setFormData, formData }) {
//   const [amenities, setAmenities] = useState(formData.amenities || []);
//   const [currentInput, setCurrentInput] = useState("");


//   console.log("amenities", amenities);



//   // Sync local → formData
//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       amenityKeys: amenities.map((a) =>
//         a.amenity ? a.amenity.key : a.key // handle GET + new amenities
//       ),
//     }));
//   }, [amenities, setFormData]);

//   const handleAdd = () => {
//     if (currentInput.trim() === "") return;

//     const newAmenity = {
//       id: Date.now(),
//       key: currentInput.trim().toUpperCase().replace(/\s+/g, "_"),
//       label: currentInput.trim(),
//     };

//     setAmenities((prev) => [...prev, newAmenity]);
//     setCurrentInput("");
//   };

//   const handleRemove = (amenityId) => {
//     setAmenities((prev) => prev.filter((a) => a.amenityId !== amenityId));
//   };

//   return (
//     <div className="space-y-3">
//       <label className="font-medium">Amenities</label>
//       <ul className="flex flex-wrap gap-2 pb-2">
//         {amenities.map((a) => (
//           <li
//             key={a.amenityId}
//             className="flex items-center rounded-full border px-3 py-1 text-sm bg-gray-50"
//           >
//             <span>{a.label || a.amenity?.label}</span>
//             <button
//               type="button"
//               onClick={() => handleRemove(a.amenityId)}
//               className="ml-2 text-red-500 hover:text-red-700"
//             >
//               <X size={14} />
//             </button>
//           </li>
//         ))}
//       </ul>
//       <div className="flex items-center gap-2">
//         <Input
//           type="text"
//           placeholder="Add amenity"
//           value={currentInput}
//           onChange={(e) => setCurrentInput(e.target.value)}
//         />
//         <Button type="button" variant="outline" onClick={handleAdd}>
//           <Plus size={16} /> Add
//         </Button>
//       </div>
//     </div>
//   );
// }

function AmenitiesInput({ setFormData, formData }) {
  const [amenities, setAmenities] = useState(formData.amenities || []);
  const [currentInput, setCurrentInput] = useState("");

  console.log("amenities", amenities);

  // Sync local → formData (directly update amenities, not amenityKeys)
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      amenities, // keep the same structure
    }));
  }, [amenities, setFormData]);

  const handleAdd = () => {
    if (currentInput.trim() === "") return;

    const newAmenity = {
      propertyId: formData.propertyId, // keep propertyId from formData
      amenityId: Date.now(), // temporary unique ID (you might replace with backend id later)
      amenity: {
        id: Date.now(),
        key: currentInput.trim().toUpperCase().replace(/\s+/g, "_"),
        label: currentInput.trim(),
      },
    };

    setAmenities((prev) => [...prev, newAmenity]);
    setCurrentInput("");
  };

  const handleRemove = (amenityId) => {
    setAmenities((prev) => prev.filter((a) => a.amenityId !== amenityId));
  };

  return (
    <div className="space-y-3">
      <label className="font-medium">Amenities</label>
      <ul className="flex flex-wrap gap-2 pb-2">
        {amenities.map((a) => (
          <li
            key={a.amenityId}
            className="flex items-center rounded-full border px-3 py-1 text-sm bg-gray-50"
          >
            <span>{a.amenity?.label}</span>
            <button
              type="button"
              onClick={() => handleRemove(a.amenityId)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2">
        <Input
          type="text"
          placeholder="Add amenity"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
        />
        <Button type="button" variant="outline" onClick={handleAdd}>
          <Plus size={16} /> Add
        </Button>
      </div>
    </div>
  );
}



/* ---------------- UPDATE PROPERTY DIALOG ---------------- */
const UpdatePropertyDialog = ({ openEdit, setOpenEdit, property }) => {
  const { mutate: updatePropertyMutate, isLoading } = useUpdateProperty();
  const { user } = getAuthData();

  const [formData, setFormData] = useState(property || {});
  const [selectedUnit, setSelectedUnit] = useState(property?.areaUnit || "");

  console.log(formData);


  useEffect(() => {
    if (property) {
      setFormData(property);
      setSelectedUnit(property.areaUnit || "");
    }
  }, [property]);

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
    setFormData((prev) => ({ ...prev, areaUnit: unit }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      description: formData.description,
      addressLine: formData.addressLine,
      type: formData.type,
      listingType: formData.listingType,
      status: formData.status,
      areaUnit: formData.areaUnit,
      contactName: formData.contactName,
      contactPhone: formData.contactPhone,
      contactEmail: formData.contactEmail,
      featuresJson: formData.featuresJson || { facing: "East", flooring: "Tiles" },
      ownerId: user.id,
      slug: formData.title?.toLowerCase().replace(/\s+/g, "-"),
      cityId: formData.cityId,
      areaId: formData.areaId,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      areaSize: formData.areaSize,
      latitude: formData.latitude || 31.5204,
      longitude: formData.longitude || 74.3587,
      isNegotiable: formData.isNegotiable,
      price: formData.price,
      publishedAt: formData.publishedAt || new Date().toISOString(),
      // ✅ Patch format for images
      images: (formData.images || []).map((img, idx) => ({
        propertyId: property.id,
        imageUrl: img.imageUrl,
        isPrimary: img.isPrimary || idx === 0,
        sortOrder: img.sortOrder ?? idx,
      })),
      // ✅ Patch format for amenities
      amenityKeys: formData.amenities.map((a) =>
        a.amenity ? a.amenity.key : a.key
      ),
    };

    updatePropertyMutate(
      { id: property.id, propertyData: payload },
      {
        onSuccess: (res) => {
          console.log("✅ Property updated", res);
          setOpenEdit(false);
        },
        onError: (err) => {
          console.error("❌ Update failed", err);
        },
      }
    );
  };

  return (
    <Dialog open={openEdit} onOpenChange={setOpenEdit}>
      <DialogContent className="overflow-auto h-screen">
        <DialogHeader>
          <DialogTitle>Update Property</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <UploadPhotoInput formData={formData} setFormData={setFormData} />
          <SaleRentRadio formData={formData} setFormData={setFormData} />

          <div className="flex items-center space-x-2">
            <Switch
              id="isNegotiable"
              checked={formData.isNegotiable}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({ ...prev, isNegotiable: checked }))
              }
            />
            <Label htmlFor="isNegotiable">
              {formData.isNegotiable ? "Negotiable" : "Fixed Price"}
            </Label>
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" value={formData.title || ""} onChange={handleChange} />
          </div>

          {/* Price */}
          <div>
            <Label htmlFor="price">Price</Label>
            <Input id="price" name="price" value={formData.price || ""} onChange={handleChange} />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description || ""}
              onChange={handleChange}
            />
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="addressLine">Address</Label>
            <Input
              id="addressLine"
              name="addressLine"
              value={formData.addressLine || ""}
              onChange={handleChange}
            />
          </div>

          {/* Bedrooms */}
          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input
              id="bedrooms"
              name="bedrooms"
              type="number"
              value={formData.bedrooms || 0}
              onChange={handleChange}
            />
          </div>

          {/* Bathrooms */}
          <div>
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Input
              id="bathrooms"
              name="bathrooms"
              type="number"
              value={formData.bathrooms || 0}
              onChange={handleChange}
            />
          </div>

          {/* Area + Unit */}
          <div className="flex justify-between items-end gap-2">
            <div>
              <Label htmlFor="areaSize">Area Size</Label>
              <Input
                id="areaSize"
                name="areaSize"
                type="number"
                value={formData.areaSize || 0}
                onChange={handleChange}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  {selectedUnit || "Select Unit"} <ChevronsUpDown />
                </Button>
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

          {/* Contact */}
          <div>
            <Label htmlFor="contactName">Contact Name</Label>
            <Input
              id="contactName"
              name="contactName"
              value={formData.contactName || ""}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="contactPhone">Contact Phone</Label>
            <Input
              id="contactPhone"
              name="contactPhone"
              value={formData.contactPhone || ""}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input
              id="contactEmail"
              name="contactEmail"
              value={formData.contactEmail || ""}
              onChange={handleChange}
            />
          </div>

          {/* Amenities */}
          <AmenitiesInput setFormData={setFormData} formData={formData} />

          {/* City + Area */}
          <AddCities setFormData={setFormData} formData={formData} />
          {formData.cityId && (
            <AddAreas setFormData={setFormData} formData={formData} cityId={formData.cityId} />
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpenEdit(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Updating..." : "Update"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePropertyDialog;
