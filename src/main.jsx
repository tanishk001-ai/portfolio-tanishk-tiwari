import { profile } from './portfolio.js'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/inter-tight/wght-italic.css'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './style.css'
createRoot(document.getElementById('root')).render(<App />)

// Umami: automatic page views plus the data-umami-event clicks. Off until profile.umamiId is set; only counts the live domain.
if (profile.umamiId) {
  const script = Object.assign(document.createElement('script'), { defer: true, src: 'https://cloud.umami.is/script.js' })
  script.dataset.websiteId = profile.umamiId
  script.dataset.domains = 'portfolio-tanishk-tiwari.vercel.app'
  document.head.appendChild(script)
}
