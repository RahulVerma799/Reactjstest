import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ColorProvider } from './Context/ColorContext.jsx'

createRoot(document.getElementById('root')).render(
 <ColorProvider>
    <App />
  </ColorProvider>
)
