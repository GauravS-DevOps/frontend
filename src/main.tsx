import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { RBACProvider } from './context/RBACContext';
import { SettingsProvider } from './context/SettingsContext';
import { SidebarProvider } from './components/ui/sidebar';
import App from './App';
import './index.css';

// Apply saved settings on initial load (before React renders)
const applySavedSettings = () => {
  // Font size
  const fontSize = localStorage.getItem('fontSize');
  if (fontSize) {
    const sizeMap: Record<string, string> = {
      small: '14px',
      medium: '16px',
      large: '18px',
    };
    document.documentElement.style.setProperty('--font-size', sizeMap[fontSize] || '16px');
  }

  // Font family
  const fontFamily = localStorage.getItem('fontFamily');
  if (fontFamily) {
    const familyMap: Record<string, string> = {
      inter: 'Inter, system-ui, sans-serif',
      system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      roboto: 'Roboto, system-ui, sans-serif',
      opensans: '"Open Sans", system-ui, sans-serif',
      lato: 'Lato, system-ui, sans-serif',
      poppins: 'Poppins, system-ui, sans-serif',
      nunito: 'Nunito, system-ui, sans-serif',
      montserrat: 'Montserrat, system-ui, sans-serif',
    };
    const family = familyMap[fontFamily] || 'Inter, system-ui, sans-serif';
    document.documentElement.style.setProperty('font-family', family);
    document.body.style.fontFamily = family;
  }

  // Accent color
  const accentColor = localStorage.getItem('accentColor');
  if (accentColor) {
    const colorMap: Record<string, string> = {
      blue: '#3b82f6',
      green: '#22c55e',
      purple: '#a855f7',
      orange: '#f97316',
      pink: '#ec4899',
      red: '#ef4444',
      cyan: '#06b6d4',
      yellow: '#eab308',
    };
    const color = colorMap[accentColor] || '#3b82f6';
    document.documentElement.style.setProperty('--color-primary', color);
    document.documentElement.style.setProperty('--primary', color);
  }
};

// Apply settings before render
applySavedSettings();

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <HashRouter>
      <AuthProvider>
        <ThemeProvider defaultTheme="system">
          <RBACProvider>
            <SettingsProvider>
              <SidebarProvider>
                <App />
              </SidebarProvider>
            </SettingsProvider>
          </RBACProvider>
        </ThemeProvider>
      </AuthProvider>
    </HashRouter>
  // </StrictMode>
);
