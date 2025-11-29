import React, { useState } from "react";
import ReverseSwitch from "./Reverse";
import LinearBar from "./LinearBar";
import SlderCheck from "./SlderCheck";

export default function SpeedControl() {
  const [reversed, setReversed] = useState(false);
  const [speed, setSpeed] = useState(80);

  return (
    <div>
      <ReverseSwitch reversed={reversed} setReversed={setReversed} />
      <SlderCheck reversed={reversed} speed={speed} setSpeed={setSpeed} /> {/* ✅ SliderCheck add karein */}
      <LinearBar speed={speed} reversed={reversed} />
    </div>
  );
}