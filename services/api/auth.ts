import api from '../api';
import { LoginRequest, RegisterRequest, JwtResponse } from '../../types';

const AUTH_URL = '/auth';

export const authApi = {
    register: async (data: RegisterRequest): Promise<JwtResponse> => {
        const response = await api.post<JwtResponse>(`${AUTH_URL}/register`, data);
        return response.data;
    },

    login: async (data: LoginRequest): Promise<JwtResponse> => {
        const response = await api.post<JwtResponse>(`${AUTH_URL}/login`, data);
        return response.data;
    },
};