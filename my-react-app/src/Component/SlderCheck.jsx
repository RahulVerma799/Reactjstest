import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { useColor } from "../Context/ColorContext";

export default function SlderCheck({ reversed, speed, setSpeed }) {
  const { color } = useColor();

  const [value, setValue] = useState(speed); 

  
  useEffect(() => {
    setValue((prev) => (reversed ? 100 - prev : prev));
  }, [reversed]);


  const handleSliderChange = (e, newValue) => {
    setValue(newValue);
    setSpeed(newValue); 
  };

  const marks = [
    { value: 0,  },
    { value: 50,  },
    { value: 100,},
  ];

  return (
    <Box sx={{ width: 300 }}>
      <Slider
        value={value}
        onChange={handleSliderChange} // ✅ Updated function use karein
        marks={marks}
        step={null}
        min={0}
        max={100}
        valueLabelDisplay="auto"
        valueLabelFormat={(v) => {
          if (!reversed) {
            if (v === 0) return "Slow";
            if (v === 50) return "Medium";
            return "Fast";
          } else {
            if (v === 0) return "Fast";
            if (v === 50) return "Medium";
            return "Slow";
          }
        }}
        sx={{
          color: color,
          "& .MuiSlider-thumb": { backgroundColor: color },
          "& .MuiSlider-track": { backgroundColor: color },
          "& .MuiSlider-markLabel": { color: color },
          "& .MuiSlider-valueLabel": {
            backgroundColor: color,
            borderRadius: "20px",
          },
        }}
      />
    </Box>
  );
}