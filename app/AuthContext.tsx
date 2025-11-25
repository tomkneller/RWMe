import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
// Using the platform-agnostic storage utility
import axios from 'axios';
import { ThemedText } from '../components/ThemedText';
import { ThemedView } from '../components/ThemedView';
import { apiLogin } from './db-service';
import { API_BASE_URL } from './db-service';
import { AccountAuth } from "@/app/models/index";
import { router } from 'expo-router';
import { storage } from './storage';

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
        console.log("checkAuth started");
        try {
                        const storedUser = await storage.getItem('authData');
            console.log("Auth data from storage:", storedUser ? "exists" : "not found");

            if (storedUser) {
                const userData = JSON.parse(storedUser); // Parse the stored JSON
                console.log("Setting user from stored data");
                setUser(userData.user);

                                const accessToken = await storage.getItem('accessToken');
                console.log("Access token:", accessToken ? "exists" : "not found");

                if (accessToken) {
                    try {
                        console.log("Making API request to verify token...");
                        const res = await axios.get(`${API_BASE_URL}/users/auth`, {
                            headers: { Authorization: `Bearer ${accessToken}` },
                        });
                        console.log("API response received");
                        
                        if (!res.data || !res.data.idusers) {
                            console.log("Invalid user data from API");
                            throw new Error('Invalid user data received');
                        }

                        console.log("Setting authenticated user data");
                        setUser(res.data);
                        setIsAuthenticated(true);
                        console.log("User authenticated successfully");
                    } catch (apiError) {
                        console.error("API Error:", apiError);
                        console.log("Cleaning up invalid auth data");
                        // If API call fails or returns invalid data, clear stored data.
                        await storage.removeItem('authData');
                        await storage.removeItem('accessToken');
                        setIsAuthenticated(false);
                        console.log("Auth invalid — navigation will be handled by layout");
                    }
                } else {
                    console.log("No access token found");
                    setIsAuthenticated(false);
                    console.log("Auth missing token — navigation will be handled by layout");
                }
            } else {
                console.log("No stored user data");
                setIsAuthenticated(false);
                console.log("No auth data — navigation will be handled by layout");
            }
        } catch (error) {
            // Handle general errors (like JSON parsing or storage access)
            console.error("Error checking auth:", error instanceof Error ? error.message : 'Unknown error');
            setIsAuthenticated(false);
            console.log("Auth check failed — navigation will be handled by layout");
        }
        console.log("checkAuth completed");
    };


    useEffect(() => {
        const initAuth = async () => {
            setError(null);
            console.log("Starting auth initialization...");
            try {
                console.log("Checking logged in state...");
                await checkLoggedIn();
                console.log("Logged in check complete");
                
                console.log("Running auth check...");
                await checkAuth();
                console.log("Auth check complete");
            } catch (error) {
                console.error("Auth initialization error:", error);
                setError(error instanceof Error ? error.message : 'An unknown error occurred');
            } finally {
                console.log("Setting loading to false");
                setIsLoading(false);
                console.log("Auth initialization complete");
            }
        };
        
        initAuth();

        // Add cleanup function
        return () => {
            console.log("AuthContext cleanup");
        };
    }, []);

    const login = async (userData: { email: string, password: string }, remember: boolean) => {
        console.log("Attempting login for:", userData.email);

        try {
            if (!userData.email || !userData.password) {
                throw new Error("Email and password are required");
            }

            //API login request
            console.log("Making API login request...");
            const { accessToken, refreshToken, user } = await apiLogin(userData);
            console.log("Login successful, received tokens and user data");

            const userLoginData = {
                user: user,
                rememberMe: remember,
            }

            console.log("Storing auth data...");
            await storage.setItem('authData', JSON.stringify(userLoginData));
            await storage.setItem('accessToken', accessToken);
            if (refreshToken) {
                await storage.setItem('refreshToken', refreshToken);
            }

            console.log("Setting user state...");
            setUser(user);
            setIsAuthenticated(true);
            console.log("Login process completed successfully");
        }
        catch (error: any) {
            console.error("Login Error:", error instanceof Error ? error.message : error);
            
            // Clear any partial auth data
            await storage.removeItem('authData');
            await storage.removeItem('accessToken');
            await storage.removeItem('refreshToken');
            
            setUser({ idusers: -1, email: '', password: '' });
            setIsAuthenticated(false);
            
            throw new Error(error instanceof Error ? error.message : "Login failed. Please check your credentials and try again.");
        }
    };

    const checkLoggedIn = async () => {
        console.log("checkLoggedIn started");
        try {
            const storedAuthData = await storage.getItem('authData');
            console.log("Stored auth data:", storedAuthData ? "exists" : "not found");

            if (storedAuthData) {
                const parsedAuthData = JSON.parse(storedAuthData);
                console.log("Auth data parsed, rememberMe:", parsedAuthData.rememberMe);

                if (parsedAuthData.rememberMe) {
                    console.log("Setting user from stored data");
                    setUser(parsedAuthData.user);
                    console.log("User set from stored data");
                }
            }
        } catch (error) {
            console.error("Error checking login:", error);
            throw error; // Propagate error to initAuth
        }
        console.log("checkLoggedIn completed");
    }

    const logout = async () => {
        try {
            await storage.removeItem('authData');
            await storage.removeItem('accessToken');
            await storage.removeItem('refreshToken');

            setUser({ idusers: -1, email: '', password: '' });
            setIsAuthenticated(false);
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    const [error, setError] = useState<string | null>(null);

    if (isLoading) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText style={{ marginBottom: 10 }}>Loading...</ThemedText>
                {error && (
                    <ThemedText style={{ color: 'red' }}>{error}</ThemedText>
                )}
            </ThemedView>
        );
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