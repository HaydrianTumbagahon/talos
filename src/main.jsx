import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import App from './App.jsx';
import SmoothScroll from './components/motion/SmoothScroll.jsx';
import { TransitionProvider } from './components/motion/TransitionProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SmoothScroll>
        <TransitionProvider>
          <App />
        </TransitionProvider>
      </SmoothScroll>
    </BrowserRouter>
  </StrictMode>,
);
