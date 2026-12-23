import { createContext, useContext, useState } from 'react';
import { loginUser, registerUser, updateProfile as apiUpdateProfile } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('lmsUser') || 'null')
  );

  const login = async (email, password) => {
    const { data } = await loginUser({ email, password });
    localStorage.setItem('lmsUser', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await registerUser({ name, email, password });
    localStorage.setItem('lmsUser', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('lmsUser');
    setUser(null);
  };

  const updateUser = async (formData) => {
    const { data } = await apiUpdateProfile(formData);
    localStorage.setItem('lmsUser', JSON.stringify(data));
    setUser(data);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
