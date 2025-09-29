import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Import Tailwind directives directly in the JavaScript bundle
// This way they won't trigger CSS linting errors
import './tailwind-directives.css'

// Import regular CSS
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
