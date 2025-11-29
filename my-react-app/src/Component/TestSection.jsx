import React, { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useColor } from "../Context/ColorContext";

const TestSection = () => {
  const [age, setAge] = useState("");
  const { color, setColor, colors } = useColor();

  const handleChange = (event) => {
    const val = event.target.value;
    setAge(val);

    if (val === 10) setColor(colors.blue);
    if (val === 20) setColor(colors.green);
    if (val === 30) setColor(colors.red);
    if (val === 40) setColor(colors.purple);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Logo */}
      <div>
        <img src="Asym.png" alt="images" />
      </div>

      {/* Dropdown */}
      <div>
        <FormControl
          fullWidth
          sx={{
            marginTop: 2,
            minWidth: 280,
          }}
        >
          <InputLabel
            sx={{
              color: color,
              "&.Mui-focused": { color: color },
            }}
          >
            
          </InputLabel>

          <Select
            value={age}
            onChange={handleChange}
            label="Choose Color"
            displayEmpty
            sx={{
              borderRadius: "10px",
              backgroundColor: "#EEEEEE",
              paddingLeft: "12px",
              fontWeight: 500,

              // ❌ removes border completely
              "& fieldset": {
                border: "none",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },

              // hover / focus no border
              "&:hover .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },

              color: age ? color : "#4b4b4b", // selected = theme color, default = grey
            }}
          >
            {/* Hidden placeholder (empty value) */}
            <MenuItem value="">
              <em></em>
            </MenuItem>

            <MenuItem value={10} sx={{ color: colors.blue }}>Blue</MenuItem>
            <MenuItem value={20} sx={{ color: colors.green }}>Green</MenuItem>
            <MenuItem value={30} sx={{ color: colors.red }}>Red</MenuItem>
            <MenuItem value={40} sx={{ color: colors.purple }}>Purple</MenuItem>
          </Select>
        </FormControl>
      </div>
    </div>
  );
};

export default TestSection;
