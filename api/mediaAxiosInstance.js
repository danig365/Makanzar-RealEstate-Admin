import axios from "axios";

const mediaAxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_MEDIA_BASE_URL || "https://media.martoo.store",
    headers: {
        "Content-Type": "multipart/form-data", // important for file uploads
        Accept: "application/json",
    },
});

export default mediaAxiosInstance;
