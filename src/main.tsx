import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import AppDiv from './components/AppDiv.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppDiv>
      <App />
    </AppDiv>
  </StrictMode>,
)
