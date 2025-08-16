import { createContext, useContext, useState } from 'react';

const IsLoggedInContext = createContext();

export const IsLoggedInProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <IsLoggedInContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </IsLoggedInContext.Provider>
  );
};

export const useLoginStatus = () => useContext(IsLoggedInContext);

