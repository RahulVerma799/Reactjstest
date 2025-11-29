import { createContext, useContext, useState } from "react";

const ColorContext = createContext();

export const ColorProvider = ({ children }) => {
  const colors = {
    blue: "#1A73E8",
    green: "#34A853",
    red: "#EA4335",
    purple: "#A142F4"
  };

  const [color, setColor] = useState(colors.blue); 

  return (
    <ColorContext.Provider value={{ color, setColor, colors }}>
      {children}
    </ColorContext.Provider>
  );
};

export const useColor = () => useContext(ColorContext);
