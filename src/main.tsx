import React from 'react'
import ReactDOM from 'react-dom/client'
import AgencyHomepage from './AgencyHomepage'

// Duplicates cursor:none from index.html so this injected style wins cascade order (avoids native cursor reappearing over videos / lower on page).
function injectCursorHideStyle() {
  const existing = document.getElementById('tp-hide-native-cursor')
  if (existing) existing.remove()
  const style = document.createElement('style')
  style.id = 'tp-hide-native-cursor'
  style.textContent = `
    html, body, html *, body *, html *::before, html *::after, body *::before, body *::after,
    video, canvas, [style] { cursor: none !important; }
  `
  document.body?.appendChild(style)
}
if (document.body) {
  injectCursorHideStyle()
} else {
  document.addEventListener('DOMContentLoaded', injectCursorHideStyle)
}
// Re-append after React mount so this style stays last in cascade
setTimeout(injectCursorHideStyle, 0)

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
