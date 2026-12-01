import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ArchiveProvider } from './context/ArchiveContext.jsx'
import './styles/tokens.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/pages.css'
import './styles/memory.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ArchiveProvider>
        <App />
      </ArchiveProvider>
    </BrowserRouter>
  </React.StrictMode>
)
