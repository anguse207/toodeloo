import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ListItemsProvider } from './context/ListItemsContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ListItemsProvider>
      <App />
    </ListItemsProvider>
  </StrictMode>,
)
