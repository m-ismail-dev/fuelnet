import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../api/api";

const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    getMe()
      .then((data) => {
        if (!ignore) setUser(data?.user ?? null);
      })
      .catch(() => {
        if (!ignore) setUser(null);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, isLoading, isAuthenticated: Boolean(user) }}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  const context = useContext(UserContext);
  if (context === undefined)
    throw new Error("user context was used outside its provider!");

  return context;
}

// eslint-disable-next-line
export { UserProvider, useUser };
