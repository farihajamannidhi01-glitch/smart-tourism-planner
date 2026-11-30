import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const USERS = [
  { id: 1, name: 'Super Admin', email: 'admin@tourguide.com', password: 'admin123', role: 'Super Admin', avatar: 'SA' },
  { id: 2, name: 'Manager Ali', email: 'manager@tourguide.com', password: 'manager123', role: 'Manager', avatar: 'MA' },
  { id: 3, name: 'Guide Rahim', email: 'guide@tourguide.com', password: 'guide123', role: 'Tour Guide', avatar: 'GR' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tg_user')); } catch { return null; }
  });

  const login = (email, password) => {
    const found = USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safe } = found;
      setUser(safe);
      localStorage.setItem('tg_user', JSON.stringify(safe));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tg_user');
  };

  const register = (data) => {
    const newUser = { id: USERS.length + 1, ...data, role: 'Customer', avatar: data.name.charAt(0).toUpperCase() };
    setUser(newUser);
    localStorage.setItem('tg_user', JSON.stringify(newUser));
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
