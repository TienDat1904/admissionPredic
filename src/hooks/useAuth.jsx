import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setError('');
    if (!email || !password || !email.includes('@')) {
      setError('Invalid email or password');
      return false;
    }
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockUser = { id: Date.now(), email, name: email.split('@')[0] };
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    return true;
  };

  const register = async (email, password) => {
    setError('');
    if (!email || !password || password.length < 6 || !email.includes('@')) {
      setError('Email required and password min 6 chars');
      return false;
    }
    // Mock delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const mockUser = { id: Date.now(), email, name: email.split('@')[0] };
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    error,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

