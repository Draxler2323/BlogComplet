// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// import * as $ from "jquery" // ---> this line

// import './index.css'
import App from './App.jsx'
// import 'owl.carousel/dist/assets/owl.carousel.css'; {/* this line */ }
// import 'owl.carousel/dist/assets/owl.theme.default.css'; {/* this line */ }
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
