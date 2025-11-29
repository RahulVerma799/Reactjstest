import { useState } from 'react'
import './App.css'

import TestSection from './Component/TestSection'
import InputCheck from './Component/InputCheck'
import ReverseSwitch from './Component/Reverse'
import LinearBar from './Component/LinearBar'
import Box from '@mui/material/Box'
import SlderCheck from './Component/SlderCheck'

function App() {
  const [totalItems, setTotalItems] = useState(1);
  const [itemsInLine, setItemsInLine] = useState(1);
  const [reversed, setReversed] = useState(false); 

  // Generate linear bars based on inputs
  const generateBars = () => {
    if (!totalItems || totalItems <= 0) return null;

    const bars = [];
    const numberOfLines = Math.ceil(totalItems / itemsInLine);

    for (let line = 0; line < numberOfLines; line++) {
      const barsInThisLine = Math.min(itemsInLine, totalItems - line * itemsInLine);
      
      const lineBars = [];
      for (let i = 0; i < barsInThisLine; i++) {
        const barIndex = line * itemsInLine + i;
        
        lineBars.push(
          <Box key={barIndex} sx={{ flex: 1, margin: "0 4px" }}>
            <LinearBar 
              speed={2 + (barIndex % 5)}
              reversed={reversed}
            />
          </Box>
        );
      }

      bars.push(
        <Box 
          key={line} 
          sx={{ 
            display: "flex", 
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 2,
            gap: 1
          }}
        >
          {lineBars}
        </Box>
      );
    }

    return bars;
  };

  return (
    <>
      <div className='h-full bg-gray-100'>

      
        <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
          <div className="max-w-3xl">

            <div className='justify-center items-center '>
              <TestSection />
            </div>

            <div  className='flex justify-center  my-4'>
              <SlderCheck />
            </div>

            <div className="mb-[-8]">
              <InputCheck
                totalItems={totalItems}
                setTotalItems={setTotalItems}
                itemsInLine={itemsInLine}
                setItemsInLine={setItemsInLine}
              />
            </div>

            <div className='mb-[-8]'>
              <ReverseSwitch reversed={reversed} setReversed={setReversed} />
            </div>

          </div>
        </div>
   
        <Box sx={{ padding: 2 ,marginTop:"-100px", width:"100%",justifyContent:"center", alignItems:"center" }}>
          {totalItems > 0 ? (
            <Box>
              {generateBars()}
            </Box>
          ) : (
            <Box sx={{ 
              textAlign: "center", 
              color: "#999", 
              padding: 2,
              fontSize: "0.9rem"
            }}>
              
            </Box>
          )}
        </Box>

      </div>
    </>
  )
}

export default App
