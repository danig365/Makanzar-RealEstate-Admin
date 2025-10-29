// src/hooks/useLogin.js
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/api/axiosInstance";

const loginUser = async ({ email, password }) => {
    const { data } = await axiosInstance.post("/auth/login", {
        email,
        password,
    });
    return data;
};

export const useLogin = () => {
    return useMutation({
        mutationFn: loginUser,
    });
};
