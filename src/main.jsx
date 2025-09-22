import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Fucked from './Fucked'
import Themes from './Themes'
o

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Fucked /> */}
    <Themes />
  </StrictMode>,
)
