import api from "./api";
import { signUp } from "./authService";

export const getAllUsers = async () => {
    const response = await api.get('/auth');
    return response.data;
}

export const createUser = async (userBody) => {
    signUp(userBody);
}

export const editUser = async (userId, userBody) => {
    const response = await api.put(`/auth/${userId}`, userBody);
    return response.data;
}

export const deleteUser = async (userId) => {
    const response = await api.delete(`/auth/${userId}`);
}

export const getUserDetails = async (userId) => {
    const response = await api.get(`/auth/${userId}`);
    return response.data;
}
