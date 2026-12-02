import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './styles/main.css'
import './styles/blueprint-base.css'
import './styles/blueprint-sections.css'
import './styles/blueprint-extras.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
