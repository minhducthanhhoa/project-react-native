import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';

const initialState: AuthState = {
    user: null,
    token: null,
    isLoggedIn: false,
    isLoading: true,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
        },
        setCredentials(state, action: PayloadAction<{ user: User, token: string }>) {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isLoggedIn = true;
            state.isLoading = false;
            state.error = null;
        },
        logout(state) {
            state.user = null;
            state.token = null;
            state.isLoggedIn = false;
            state.isLoading = false;
            state.error = null;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
            state.isLoading = false;
        },
    },
});

export const { setLoading, setCredentials, logout, setError } = authSlice.actions;

export default authSlice.reducer;