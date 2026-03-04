import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./App.tsx";
import "./index.css";
import { useAppStore } from './lib/store'

// Initialize the store from localStorage/backend
useAppStore.getState().initialize();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
