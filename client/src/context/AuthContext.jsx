import { createContext, useContext, useEffect, useState } from 'react';
import api, { TOKEN_KEY } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Only "loading" if there is a saved token we must verify
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY));

  // On first load, ask the server who the saved token belongs to
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    api
      .get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch((err) => {
  // Only discard the token if the server actually rejected it
  if (err.response?.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
  }
})
      .finally(() => setLoading(false));
  }, []);

  const saveSession = ({ user: newUser, token }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(newUser);
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    saveSession(data);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);