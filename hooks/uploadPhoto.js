import mediaAxiosInstance from "@/api/mediaAxiosInstance";


export const uploadPhoto = async (file) => {
  const formData = new FormData();
  formData.append("photo", file);


  const { data } = await mediaAxiosInstance.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });


  return data;
};




export const deletePhoto = async (filePath) => {
  try {
    const response = await mediaAxiosInstance.delete("/delete", {
      data: { path: filePath }, // request body for DELETE
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error deleting file:", error);
    throw error;
  }
};
