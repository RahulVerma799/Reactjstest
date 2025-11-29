import React from "react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useColor } from "../Context/ColorContext";

export default function InputCheck({ totalItems, setTotalItems, itemsInLine, setItemsInLine }) {
  const { color } = useColor(); 

  // Handle input changes with limits
  const handleTotalItemsChange = (e) => {
    const value = Math.min(Math.max(1, Number(e.target.value) || 1), 30);
    setTotalItems(value);
  };

  const handleItemsInLineChange = (e) => {
    const value = Math.min(Math.max(1, Number(e.target.value) || 1), 15);
    setItemsInLine(value);
  };

  return (
    <div className="flex flex-col">
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          '& > :not(style)': { m: 1, width: '35ch' }
        }}
        noValidate
        autoComplete="off"
      >
        {/* Total Items Input */}
        <TextField
          label="Total Items"
          variant="outlined"
          type="number"
          inputProps={{ min:0, max: 30 }}
          value={totalItems}
          onChange={handleTotalItemsChange}
          sx={{
            "& label": {
              color: color, // ✅ Default grey color
            },
            "& label.Mui-focused": {
              color: color, // ✅ Focused state mein selected color
            },
            "& .MuiOutlinedInput-root": {
              height: "50px",
              borderRadius: "12px",
              "& fieldset": {
                borderColor: color, // ✅ Default border color
              },
              "&:hover fieldset": {
                borderColor: color, // ✅ Hover state mein dark grey
              },
              "&.Mui-focused fieldset": {
                borderColor: color, // ✅ Focused state mein selected color
              },
            },
          }}
        />

        {/* Items in Line Input */}
        <TextField
          label="Items in Line"
          variant="outlined"
          type="number"
          inputProps={{ min: 0, max: 15 }}
          value={itemsInLine}
          onChange={handleItemsInLineChange}
          sx={{
            "& label": {
              color: color, // ✅ Default grey color
            },
            "& label.Mui-focused": {
              color: color, // ✅ Focused state mein selected color
            },
            "& .MuiOutlinedInput-root": {
              height: "50px",
              borderRadius: "12px",
              "& fieldset": {
                borderColor: color, // ✅ Default border color
              },
              "&:hover fieldset": {
                borderColor: color, // ✅ Hover state mein dark grey
              },
              "&.Mui-focused fieldset": {
                borderColor: color, // ✅ Focused state mein selected color
              },
            },
          }}
        />
      </Box>
    </div>
  );
}