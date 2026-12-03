import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/300.css'
import '@fontsource/cormorant-garamond/300-italic.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource-variable/manrope'
import './styles/base.css'
import App from './App.jsx'

import { initSmoothScroll } from './lib/motion'

document.documentElement.classList.add('js')
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)
initSmoothScroll()

createRoot(document.getElementById('root')).render(<App />)
