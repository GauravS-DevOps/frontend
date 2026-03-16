import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AppSettings,
  defaultSettings,
  themeColors,
  fontFamilies,
  fontSizes,
} from '../config/settings.config';

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  updateNotification: (id: string, channel: 'email' | 'push' | 'inApp', enabled: boolean) => void;
  resetSettings: () => void;
  toggleSidebar: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const SETTINGS_COOKIE_KEY = 'app_settings';

// Cookie helpers
const setCookie = (name: string, value: string, days: number = 365) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
};

const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop()?.split(';').shift() || '');
  }
  return null;
};

// Load settings from cookie
const loadSettings = (): AppSettings => {
  try {
    const stored = getCookie(SETTINGS_COOKIE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...defaultSettings, ...parsed };
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
  return defaultSettings;
};

// Save settings to cookie
const saveSettings = (settings: AppSettings): void => {
  try {
    setCookie(SETTINGS_COOKIE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
};

// Apply theme classes to document
const applyThemeClasses = (settings: AppSettings): void => {
  const html = document.documentElement;
  const body = document.body;

  // Remove existing theme classes
  themeColors.forEach((t) => {
    if (t.className) {
      html.classList.remove(t.className);
      body.classList.remove(t.className);
    }
  });
  fontFamilies.forEach((f) => {
    html.classList.remove(f.className);
    body.classList.remove(f.className);
  });
  fontSizes.forEach((s) => {
    html.classList.remove(s.className);
    body.classList.remove(s.className);
  });

  // Apply dark/light mode
  if (settings.theme === 'dark') {
    html.classList.add('dark');
  } else if (settings.theme === 'light') {
    html.classList.remove('dark');
  } else {
    // System preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }

  // Apply theme color
  const themeColor = themeColors.find((t) => t.id === settings.themeColor);
  if (themeColor?.className) {
    html.classList.add(themeColor.className);
    body.classList.add(themeColor.className);
  }

  // Apply font family
  const font = fontFamilies.find((f) => f.id === settings.fontFamily);
  if (font?.className) {
    html.classList.add(font.className);
    body.classList.add(font.className);
  }

  // Apply font size
  const fontSize = fontSizes.find((s) => s.id === settings.fontSize);
  if (fontSize?.className) {
    html.classList.add(fontSize.className);
    body.classList.add(fontSize.className);
  }
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  // Apply theme on mount and when settings change
  useEffect(() => {
    applyThemeClasses(settings);
    saveSettings(settings);
  }, [settings]);

  // Listen for system theme changes
  useEffect(() => {
    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => applyThemeClasses(settings);
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, [settings.theme]);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const updateNotification = useCallback(
    (id: string, channel: 'email' | 'push' | 'inApp', enabled: boolean) => {
      setSettings((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          [id]: {
            ...prev.notifications[id],
            [channel]: enabled,
          },
        },
      }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      sidebarCollapsed: !prev.sidebarCollapsed,
    }));
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        updateNotification,
        resetSettings,
        toggleSidebar,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
