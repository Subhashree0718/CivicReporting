import React, { createContext, useState, ReactNode } from "react";

// Define the shape of your context
interface AppContextProps {
  user: string | null;
  setUser: (user: string | null) => void;
}

export const AppContext = createContext<AppContextProps>({
  user: null,
  setUser: () => {},
});

// Create the provider
interface Props {
  children: ReactNode;
}

export const AppProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<string | null>(null);

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};
