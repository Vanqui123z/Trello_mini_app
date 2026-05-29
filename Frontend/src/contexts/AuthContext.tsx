import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
interface User {
    userId: string;
    email: string;
}
interface AuthContextType {
    user: User | null;
    token: string;
    login: (userData: User, accessToken: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const userSave = localStorage.getItem("user");
        return userSave ? JSON.parse(userSave) : null;
    });
    const [token, setToken] = useState<string>(() => localStorage.getItem("token") || "");
    const navigation = useNavigate();

    const login = (userData: User, accessToken: string) => {
        setUser(userData);
        setToken(accessToken);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", accessToken);
    }

    const logout = () => {
        setUser(null);
        setToken("");
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigation("/auth/signin");
    }
    return (
        <AuthContext.Provider value={{ user, token, login, logout }} >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
