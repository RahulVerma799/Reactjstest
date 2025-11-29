import * as React from "react";
import { styled } from "@mui/material/styles";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import Box from "@mui/material/Box";
import { useColor } from "../Context/ColorContext";

const ColorLinearProgress = styled(LinearProgress)(({ barcolor }) => ({
  height: 20,
  borderRadius: 10,
  border: "2px solid black",

  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "#e0e0e0",
  },

  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: barcolor,
  },
}));

export default function LinearBar({ speed, reversed }) {
  const { color } = useColor();

  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (speed === 0) return; // no speed → no movement

    const interval = setInterval(() => {
      setValue((prev) => {
        const step = speed / 20; // speed → animation speed

        if (!reversed) {
          // ✅ Left to right (forward)
          return prev + step >= 100 ? 0 : prev + step;
        } else {
          // ✅ Right to left (reverse)
          return prev - step <= 0 ? 100 : prev - step;
        }
      });
    }, 50);

    return () => clearInterval(interval);
  }, [speed, reversed]); // ✅ reversed dependency rakhein

  return (
    <Box sx={{ width: "100%", height: "20%", padding: 2 }}>
      <ColorLinearProgress
        variant="determinate"
        value={value}
        barcolor={color}
      />
    </Box>
  );
}