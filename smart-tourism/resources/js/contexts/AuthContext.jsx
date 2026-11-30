import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('auth_token');
            if (token) {
                try {
                    const response = await api.get('/user');
                    setUser(response.data);
                } catch (error) {
                    console.error('Session expired or invalid', error);
                    localStorage.removeItem('auth_token');
                    setUser(null);
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const response = await api.post('/login', { email, password });
            const { token, user: userData } = response.data;
            localStorage.setItem('auth_token', token);
            setUser(userData);
            return userData;
        } catch (error) {
            throw error.response?.data?.message || 'Login failed';
        } finally {
            setLoading(false);
        }
    };

    const register = async (name, email, password, password_confirmation, phone, country) => {
        setLoading(true);
        try {
            const response = await api.post('/register', {
                name,
                email,
                password,
                password_confirmation,
                phone,
                country
            });
            const { token, user: userData } = response.data;
            localStorage.setItem('auth_token', token);
            setUser(userData);
            return userData;
        } catch (error) {
            throw error.response?.data?.errors || error.response?.data?.message || 'Registration failed';
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout error on server', error);
        } finally {
            localStorage.removeItem('auth_token');
            setUser(null);
            setLoading(false);
        }
    };

    const updateProfile = async (profileData) => {
        try {
            const response = await api.put('/user', profileData);
            setUser(response.data.user);
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Failed to update profile';
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
