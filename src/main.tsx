import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AppProvider } from './provider'
import './index.css'
import './account.css'
import './admin.css'
const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')
createRoot(root).render(<StrictMode><AppProvider><App /></AppProvider></StrictMode>)
