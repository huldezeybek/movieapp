import { createRoot } from 'react-dom/client'
import './index.css'
import BCProvider from './provider/Provider'

createRoot(document.getElementById('root')!).render(<BCProvider />)
