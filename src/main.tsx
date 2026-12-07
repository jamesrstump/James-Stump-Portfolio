import React from 'react'
import ReactDOM from 'react-dom/client'
import Homepage from './Homepage'

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <Homepage />
    </React.StrictMode>,
  )
} else {
  console.error("Failed to find the root element");
}
