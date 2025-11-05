import { Stack, Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAuth';
import { Provider } from 'react-redux';
import { store } from '../store'; 
import React from 'react';

const AuthWrapper = () => {
    const { isLoggedIn, isLoading } = useAuth();

    if (isLoading) {
        return <LoadingScreen />; 
    }

    if (isLoggedIn) {
        return (
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            </Stack>
        );
    }
    
    return <Redirect href="/(auth)/signUp" />;
};

const RootLayout = () => {
    return (
        <Provider store={store}> 
            <AuthWrapper />
        </Provider>
    );
};

export default RootLayout;

const LoadingScreen = () => {
    return <Stack><Stack.Screen name="loading" options={{ title: 'Loading...', headerShown: false }} /></Stack>;
};