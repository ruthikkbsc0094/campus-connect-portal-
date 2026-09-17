import { useState, useEffect } from 'react';
import AuthModule from './components/AuthModule';

export default function App() {
  const [activeTab, setActiveTab] = useState('login');

  useEffect(() => {
    const scrollToAuth = (mode) => {
      setActiveTab(mode);
      const authSection = document.getElementById('auth-section');
      if (authSection) {
        authSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#login') scrollToAuth('login');
      if (hash === '#register') scrollToAuth('register');
    };

    // Check initial hash on mount
    handleHash();

    // Add event listener for hashchange event
    window.addEventListener('hashchange', handleHash);

    // Capture navigation clicks (#login and #register) from the static HTML header
    const handleNavClick = (e) => {
      const anchor = e.target.closest('a[href="#login"], a[href="#register"]');
      if (anchor) {
        e.preventDefault();
        const hash = anchor.getAttribute('href');
        const mode = hash === '#login' ? 'login' : 'register';
        window.location.hash = hash;
        scrollToAuth(mode);
      }
    };

    document.addEventListener('click', handleNavClick);

    // Clean up listeners on unmount to prevent memory leaks
    return () => {
      window.removeEventListener('hashchange', handleHash);
      document.removeEventListener('click', handleNavClick);
    };
  }, []);

  return <AuthModule initialMode={activeTab} />;
}
