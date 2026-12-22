import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {keycloak} from "@/shared/keycloak.ts";

const root = createRoot(document.getElementById('root')!)


keycloak
    .init({onLoad: 'login-required', checkLoginIframe: false})
    .then(() =>
        root.render(
          <StrictMode>
            <App />
          </StrictMode>,
        )
    )
    .catch(() => root.render(<p>Login Failed</p>))

