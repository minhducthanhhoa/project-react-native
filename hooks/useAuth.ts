import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store'; 
import { storage } from '../utils/storage';
import { authApi } from '../services/api/auth';
import { setCredentials, logout, setLoading, setError } from '../store/slices/authSlice';
import { LoginRequest, RegisterRequest, User } from '../types';

export const useAuth = () => {
    const { isLoggedIn, user, token, isLoading } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch();

    useEffect(() => {
        const loadUserFromStorage = async () => {
            const storedToken = await storage.getToken();
            const storedUser = await storage.getUser();
            
            if (storedToken && storedUser) {
                try {
                    const parsedUser: User = JSON.parse(storedUser);
                    dispatch(setCredentials({ user: parsedUser, token: storedToken }));
                } catch (e) {
                    console.error("Error parsing stored user data", e);
                    await storage.clear(); 
                    dispatch(logout()); 
                }
            } else {
                dispatch(setLoading(false));
            }
        };

        if (isLoading) {
             loadUserFromStorage();
        }
    }, [dispatch, isLoading]);

    const register = async (data: RegisterRequest) => {
        dispatch(setLoading(true));
        try {
            const res = await authApi.register(data);
            
            const newUser: User = { 
                id: res.id, 
                username: res.username, 
                email: res.email, 
                roles: res.roles 
            };
            
            dispatch(setLoading(false));
            return true;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || "Đăng ký thất bại.";
            dispatch(setError(errorMessage));
            dispatch(setLoading(false));
            return false;
        }
    };

    const login = async (data: LoginRequest) => {
        dispatch(setLoading(true));
        try {
            const res = await authApi.login(data);
            
            const newUser: User = { 
                id: res.id, 
                username: res.username, 
                email: res.email, 
                roles: res.roles 
            };
            
            await storage.set(res.token, JSON.stringify(newUser));
            
            dispatch(setCredentials({ user: newUser, token: res.token }));
            return true;
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || "Tên đăng nhập hoặc mật khẩu không đúng.";
            dispatch(setError(errorMessage));
            dispatch(setLoading(false));
            return false;
        }
    };

    const signOut = async () => {
        await storage.clear(); 
        dispatch(logout()); 
    };

    return {
        isLoggedIn,
        user,
        token,
        isLoading,
        login,
        register,
        signOut,
        error: useSelector((state: RootState) => state.auth.error),
    };
};
