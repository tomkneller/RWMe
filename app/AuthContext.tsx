import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { ThemedText } from '../components/ThemedText';
import { apiLogin } from './db-service';
import { AccountAuth } from "@/app/models/index";
import { router } from 'expo-router';

interface AuthContextType {
    user: AccountAuth | null;
    login: (userData: any, remember: boolean) => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
    isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    login: async () => { },
    logout: async () => { },
    isLoading: false,
    isAuthenticated: false
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState({ idusers: -1, email: '', password: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const checkAuth = async () => {
        try {
            const storedUser = await SecureStore.getItemAsync('authData');

            if (storedUser) {
                const userData = JSON.parse(storedUser); // Parse the stored JSON
                setUser(userData.user);

                const accessToken = await SecureStore.getItemAsync('accessToken');

                if (accessToken) {
                    const res = await axios.get('/api/user', {
                        headers: { Authorization: `Bearer ${accessToken}` },
                    });
                    setUser(res.data);
                    setIsAuthenticated(true);
                }
                else {
                    setIsAuthenticated(false);
                }

            }
            else {
                setIsAuthenticated(false);
            }
        } catch (error: any) {
            console.error("Error checking auth:", error.response.data);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        checkLoggedIn();
        checkAuth();


    }, []);

    const login = async (userData: { email: string, password: string }, remember: boolean) => {
        console.log(userData);

        try {
            //API login request
            const { accessToken, refreshToken, user } = await apiLogin(userData);

            const userLoginData = {
                user: user,
                rememberMe: remember,
            }

            await SecureStore.setItemAsync('authData', JSON.stringify(userLoginData)); // Store user data
            await SecureStore.setItemAsync('accessToken', accessToken); // Store access token
            // ... (store refresh token if needed - using SecureStore)
            setUser(user);
            setIsAuthenticated(true);
        }
        catch (error) {
            console.error("Login Error: ", error);
            throw error;

        }
    };

    const checkLoggedIn = async () => {
        try {
            const storedAuthData = await SecureStore.getItemAsync('authData');

            if (storedAuthData) {
                const parsedAuthData = JSON.parse(storedAuthData);

                if (parsedAuthData.rememberMe) {

                    setUser(parsedAuthData.user);


                }
            }
        } catch (error) {
            console.error("Error checking login", error);
        }
        finally {
            setIsLoading(false)
        }
    }

    const logout = async () => {
        try {
            await SecureStore.deleteItemAsync('authData');
            await SecureStore.deleteItemAsync('accessToken');
            // ... (delete refresh token when stored)

            setUser({ idusers: -1, email: '', password: '' });
            setIsAuthenticated(false);
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    if (isLoading) {
        return <ThemedText>Loading</ThemedText>;
    }

    const value: AuthContextType = {
        user,
        login,
        logout,
        isLoading,
        isAuthenticated,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};



// // Custom hook to use the AuthContext and redirect if not logged in
// export const useAuth = (AuthContext: React.Context<AuthContextType>) => {
//     const context = useContext(AuthContext);
//     if (!context) {
//         throw new Error('useAuth must be used within an AuthProvider');
//     }

//     useEffect(() => {
//         if (!context.isLoading && !context.user) {
//             router.replace('/loginScreen');
//         }
//     }, [context.isLoading, context.user]);

//     return context;
// };

export default AuthContext;