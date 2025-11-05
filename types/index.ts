export type RoleName = 'ROLE_USER' | 'ROLE_ADMIN' | 'ROLE_MODERATOR';

export interface RegisterRequest {
    username: string;
    password: string;
    email: string;
    firstName: string;
    gender: 'MALE' | 'FEMALE';
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface JwtResponse {
    token: string;
    type: string; 
    id: number;
    username: string;
    email: string;
    roles: RoleName[];
}

export interface User {
    id: number;
    username: string;
    email: string;
    roles: RoleName[];
}

export interface AuthState {
    user: User | null;
    token: string | null; 
    isLoggedIn: boolean;
    isLoading: boolean;
    error: string | null;
}