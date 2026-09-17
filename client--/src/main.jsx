import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { initCarousel } from './carousel.js';

function mount() {
  // Mounts React specifically to your auth-root div in index.html
  const authRoot = document.getElementById('auth-root');
  if (authRoot) {
    createRoot(authRoot).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }

  // Initialize static carousel interactivity
  initCarousel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}
