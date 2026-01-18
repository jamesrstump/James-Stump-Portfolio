import React from 'react'
import ReactDOM from 'react-dom/client'
import AgencyHomepage from './AgencyHomepage'

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <AgencyHomepage />
    </React.StrictMode>,
  )
} else {
  console.error("Failed to find the root element");
}
