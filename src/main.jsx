import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// Self-hosted fonts (no external requests, better performance).
import '@fontsource/anton/400.css'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/caveat/400.css'
import '@fontsource/caveat/600.css'

import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
