import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { loadGoatCounter } from './analytics/loadGoatCounter'
import { goatCounter } from './data/analytics'

// 公開用に作ったときだけ、開かれた回数を数える（開発サーバーとテストでは数えない）
if (import.meta.env.PROD) {
  loadGoatCounter(document, goatCounter)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
