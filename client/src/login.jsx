import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AuthPage from './pages/AuthPage.jsx';

function mount() {
  const root = document.getElementById('auth-page-root');
  if (root) {
    createRoot(root).render(
      <StrictMode>
        <AuthPage />
      </StrictMode>
    );
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}
