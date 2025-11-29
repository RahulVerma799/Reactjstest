import React from "react";
import Switch from "@mui/material/Switch";
import Box from "@mui/material/Box";
import { useColor } from "../Context/ColorContext";

export default function ReverseSwitch({ reversed, setReversed }) {
  const { color } = useColor();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "full",
        background: "#f7f3fa",
        padding: "10px 12px",
        borderRadius: "10px",
      }}
    >
      <span style={{ color: color, fontWeight: 600 }}>Reverse</span>

      <Switch
        checked={reversed}
        onChange={(e) => setReversed(e.target.checked)}
        sx={{
          width: 52,
          height: 28,
          padding: 0,
          "& .MuiSwitch-switchBase": {
            padding: 0.5,
            
            color: "#777",              
            "&.Mui-checked": {
              transform: "translateX(24px)",
              color: color,
            }
          },
          "& .MuiSwitch-thumb": {
            width: 20,
            height: 20,
            boxShadow: "none",
          },
          "& .MuiSwitch-track": {
            borderRadius: 20,
            border: "2px solid #b5b4bc", 
            backgroundColor: "#e2e0e8", 
            opacity: 1,
          },
          "& .Mui-checked + .MuiSwitch-track": {
            backgroundColor: "#e2e0e8",
          }
        }}
      />
    </Box>
  );
}
