"use client";

import { useState, useRef } from "react";
import { deletePhoto, uploadPhoto } from "@/hooks/uploadPhoto";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Carousel,
  CarouselItem,
  CarouselContent,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"; // ShadCN Carousel
import { Card, CardContent } from "@/components/ui/card";

export default function UploadPhotoInput({ formData, setFormData }) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  // When uploading
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploading(true);
      const res = await uploadPhoto(file);

      setFormData((prev) => {
        const hasPrimary = prev.images?.some((img) => img.isPrimary);

        const newImage = hasPrimary
          ? {
            imageUrl: res.url,
            sortOrder: prev.images.filter((i) => !i.isPrimary).length + 1,
          }
          : {
            imageUrl: res.url,
            isPrimary: true,
          };

        return {
          ...prev,
          images: [...(prev.images || []), newImage],
        };
      });
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploading(false);
    }
  };


  // When deleting
  const handleDelete = async (sortOrderOrUrl) => {
    const image = formData.images.find(
      (img) => img.sortOrder === sortOrderOrUrl || img.imageUrl === sortOrderOrUrl
    );
    if (!image) return;

    try {
      await deletePhoto(image.imageUrl.split("/").pop());

      let updatedImages = formData.images.filter((img) => img !== image);

      // If no primary left → make the first image primary
      if (!updatedImages.some((img) => img.isPrimary) && updatedImages.length > 0) {
        updatedImages[0] = { ...updatedImages[0], isPrimary: true };
        delete updatedImages[0].sortOrder; // ensure no sortOrder for primary
      }

      // Reassign sortOrder starting from 1 for non-primary
      let counter = 1;
      updatedImages = updatedImages.map((img) =>
        img.isPrimary
          ? { imageUrl: img.imageUrl, isPrimary: true } // only primary field
          : { imageUrl: img.imageUrl, sortOrder: counter++ }
      );

      setFormData((prev) => ({
        ...prev,
        images: updatedImages,
      }));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };



  // When toggling primary
  const handleSetPrimary = (sortOrder, checked) => {
    setFormData((prev) => {
      let updated = prev.images.map((img) => ({ ...img }));

      if (checked) {
        updated = updated.map((img) => {
          if (img.sortOrder === sortOrder) {
            return { imageUrl: img.imageUrl, isPrimary: true }; // make primary only
          }
          return { imageUrl: img.imageUrl }; // temporarily clear
        });
      }

      // Reassign sortOrder for all non-primary
      let counter = 1;
      updated = updated.map((img) =>
        img.isPrimary
          ? { imageUrl: img.imageUrl, isPrimary: true }
          : { imageUrl: img.imageUrl, sortOrder: counter++ }
      );

      return { ...prev, images: updated };
    });
  };



  return (
    <div className="flex flex-col gap-4">
      {/* Upload Button */}
      <Button
        type="button"
        variant="outline"
        onClick={() => fileInputRef.current?.click()}
      >
        ➕ Add Photo
      </Button>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="hidden"
        onChange={handleFileChange}
      />

      {uploading && <p className="text-sm text-blue-500">Uploading...</p>}

      {/* Carousel for uploaded images */}
      {formData.images?.length > 0 && (
        <Carousel className="w-full max-w-md mx-auto">
          <CarouselContent>
            {formData.images.map((img, idx) => (
              <CarouselItem key={idx}>
                <div className="p-1 relative">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <img
                        src={img.imageUrl}
                        alt={`Uploaded ${idx}`}
                        className="object-cover w-full h-full rounded-lg"
                      />
                    </CardContent>
                  </Card>

                  {/* Primary Switch & Delete Button */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-2">
                    <Switch
                      checked={img.isPrimary}
                      onCheckedChange={(checked) =>
                        handleSetPrimary(img.sortOrder, checked)
                      }
                    />
                    <Label className="text-sm">Primary</Label>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    className="absolute bottom-2 right-2"
                    onClick={() => handleDelete(img.sortOrder)}
                  >
                    Delete
                  </Button>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2" />
          <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2" />
        </Carousel>
      )}
    </div>
  );
}
