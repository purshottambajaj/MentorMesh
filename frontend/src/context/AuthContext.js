import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();


export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);


  useEffect(() => {

    const data = localStorage.getItem("user");

    if (data) {
      setUser(JSON.parse(data));
    }

  }, []);


  const login = (data) => {

    localStorage.setItem("user", JSON.stringify(data));

    setUser(data);
  };


  const logout = () => {

    localStorage.removeItem("user");

    setUser(null);
  };


  return (

    <AuthContext.Provider value={{ user, login, logout }}>

      {children}

    </AuthContext.Provider>
  );
}
