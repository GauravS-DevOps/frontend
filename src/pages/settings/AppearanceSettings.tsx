import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';
import { 
  Sun, 
  Moon, 
  Monitor, 
  Check,
  Type,
  Gauge,
  Sparkles,
} from 'lucide-react';

// Sidebar color options
const sidebarColors = [
  { id: 'default', name: 'Default', light: '#fafafa', dark: '#1a1a1a' },
  { id: 'dark', name: 'Dark', light: '#1e293b', dark: '#0f172a' },
  { id: 'blue', name: 'Blue', light: '#1e40af', dark: '#1e3a8a' },
  { id: 'green', name: 'Green', light: '#166534', dark: '#14532d' },
  { id: 'purple', name: 'Purple', light: '#7c3aed', dark: '#6d28d9' },
  { id: 'orange', name: 'Orange', light: '#c2410c', dark: '#9a3412' },
  { id: 'slate', name: 'Slate', light: '#334155', dark: '#1e293b' },
  { id: 'indigo', name: 'Indigo', light: '#4338ca', dark: '#3730a3' },
];

// Accent color options
const accentColors = [
  { id: 'blue', name: 'Blue', color: '#3b82f6' },
  { id: 'green', name: 'Green', color: '#22c55e' },
  { id: 'purple', name: 'Purple', color: '#a855f7' },
  { id: 'orange', name: 'Orange', color: '#f97316' },
  { id: 'pink', name: 'Pink', color: '#ec4899' },
  { id: 'red', name: 'Red', color: '#ef4444' },
  { id: 'cyan', name: 'Cyan', color: '#06b6d4' },
  { id: 'yellow', name: 'Yellow', color: '#eab308' },
];

// Font size options
const fontSizes = [
  { id: 'small', name: 'Small', size: '14px' },
  { id: 'medium', name: 'Medium', size: '16px' },
  { id: 'large', name: 'Large', size: '18px' },
];

// Font family options
const fontFamilies = [
  { id: 'inter', name: 'Inter', family: 'Inter, system-ui, sans-serif' },
  { id: 'system', name: 'System', family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
  { id: 'roboto', name: 'Roboto', family: 'Roboto, system-ui, sans-serif' },
  { id: 'opensans', name: 'Open Sans', family: '"Open Sans", system-ui, sans-serif' },
  { id: 'lato', name: 'Lato', family: 'Lato, system-ui, sans-serif' },
  { id: 'poppins', name: 'Poppins', family: 'Poppins, system-ui, sans-serif' },
  { id: 'nunito', name: 'Nunito', family: 'Nunito, system-ui, sans-serif' },
  { id: 'montserrat', name: 'Montserrat', family: 'Montserrat, system-ui, sans-serif' },
];

export const AppearanceSettings: React.FC = () => {
  const { theme, setTheme, isDark } = useTheme();
  const { settings, updateSettings } = useSettings();
  
  const [sidebarColor, setSidebarColor] = useState(settings.sidebarColor || 'default');
  const [accentColor, setAccentColor] = useState(settings.accentColor || 'blue');
  const [fontSize, setFontSize] = useState(settings.fontSize || 'medium');
  const [fontFamily, setFontFamily] = useState(settings.fontFamily || 'inter');
  const [compactMode, setCompactMode] = useState(settings.compactMode || false);
  const [animations, setAnimations] = useState(settings.animations !== false);

  // Save settings when they change
  useEffect(() => {
    updateSettings({
      sidebarColor,
      accentColor,
      fontSize,
      fontFamily,
      compactMode,
      animations,
    });
  }, [sidebarColor, accentColor, fontSize, fontFamily, compactMode, animations]);

  // Apply sidebar color to localStorage and dispatch event
  useEffect(() => {
    // Save to localStorage for ProtectedLayout to read
    localStorage.setItem('sidebarColor', sidebarColor);
    
    // Dispatch custom event to notify ProtectedLayout
    window.dispatchEvent(new CustomEvent('sidebarColorChange', { detail: sidebarColor }));
  }, [sidebarColor]);

  // Apply accent color to CSS variables
  useEffect(() => {
    const root = document.documentElement;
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
    root.style.setProperty('--color-primary', color);
    root.style.setProperty('--primary', color);
    
    // Also save to localStorage
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor]);

  // Apply font size to document
  useEffect(() => {
    const size = fontSizes.find(f => f.id === fontSize)?.size || '16px';
    document.documentElement.style.setProperty('--font-size', size);
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize]);

  // Apply font family to document
  useEffect(() => {
    const family = fontFamilies.find(f => f.id === fontFamily)?.family || 'Inter, system-ui, sans-serif';
    document.documentElement.style.setProperty('font-family', family);
    document.body.style.fontFamily = family;
    localStorage.setItem('fontFamily', fontFamily);
  }, [fontFamily]);

  const themeOptions = [
    { value: 'light', label: 'Light', icon: Sun, description: 'Light background with dark text' },
    { value: 'dark', label: 'Dark', icon: Moon, description: 'Dark background with light text' },
    { value: 'system', label: 'System', icon: Monitor, description: 'Follow system preference' },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Theme Mode */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5" />
            Theme Mode
          </CardTitle>
          <CardDescription>
            Choose how the application appears to you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={`relative flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <Icon className={`h-8 w-8 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="text-center">
                    <p className={`font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                      {option.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Sidebar Color */}
      <Card>
        <CardHeader>
          <CardTitle>Sidebar Color</CardTitle>
          <CardDescription>
            Choose a color theme for the sidebar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {sidebarColors.map((color) => {
              const isSelected = sidebarColor === color.id;
              const bgColor = isDark ? color.dark : color.light;
              return (
                <button
                  key={color.id}
                  onClick={() => setSidebarColor(color.id)}
                  className={`relative flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-1 -right-1">
                      <div className="bg-primary text-primary-foreground rounded-full p-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                    </div>
                  )}
                  <div
                    className="w-8 h-8 rounded-md border"
                    style={{ backgroundColor: bgColor }}
                  />
                  <span className="text-xs font-medium">{color.name}</span>
                </button>
              );
            })}
          </div>
          
          {/* Sidebar Preview */}
          <div className="mt-4 p-4 border rounded-lg">
            <Label className="text-sm font-medium mb-2 block">Preview</Label>
            <div 
              className="w-full max-w-xs p-3 rounded-lg"
              style={{ 
                backgroundColor: isDark 
                  ? sidebarColors.find(c => c.id === sidebarColor)?.dark 
                  : sidebarColors.find(c => c.id === sidebarColor)?.light,
                color: sidebarColor === 'default' ? (isDark ? '#fff' : '#000') : '#fff'
              }}
            >
              <div className="space-y-2 text-sm">
                <div className="px-3 py-2 rounded bg-white/20">Dashboard</div>
                <div className="px-3 py-2 rounded hover:bg-white/10">Tasks</div>
                <div className="px-3 py-2 rounded hover:bg-white/10">Reports</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accent Color */}
      <Card>
        <CardHeader>
          <CardTitle>Accent Color</CardTitle>
          <CardDescription>
            Choose an accent color for buttons and interactive elements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {accentColors.map((color) => {
              const isSelected = accentColor === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => setAccentColor(color.id)}
                  className={`relative flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-1 -right-1">
                      <div className="bg-primary text-primary-foreground rounded-full p-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                    </div>
                  )}
                  <div
                    className="w-8 h-8 rounded-full border"
                    style={{ backgroundColor: color.color }}
                  />
                  <span className="text-xs font-medium">{color.name}</span>
                </button>
              );
            })}
          </div>
          
          {/* Accent Preview */}
          <div className="mt-4 p-4 border rounded-lg">
            <Label className="text-sm font-medium mb-2 block">Preview</Label>
            <div className="flex flex-wrap gap-2">
              <button 
                className="px-4 py-2 rounded-md text-white text-sm font-medium"
                style={{ backgroundColor: accentColors.find(c => c.id === accentColor)?.color }}
              >
                Primary Button
              </button>
              <button 
                className="px-4 py-2 rounded-md text-sm font-medium border-2"
                style={{ 
                  borderColor: accentColors.find(c => c.id === accentColor)?.color,
                  color: accentColors.find(c => c.id === accentColor)?.color
                }}
              >
                Outline Button
              </button>
              <span 
                className="px-3 py-1 rounded-full text-white text-xs font-medium"
                style={{ backgroundColor: accentColors.find(c => c.id === accentColor)?.color }}
              >
                Badge
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Font Size */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Font Size
          </CardTitle>
          <CardDescription>
            Adjust the base font size for the application
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {fontSizes.map((size) => {
              const isSelected = fontSize === size.id;
              return (
                <button
                  key={size.id}
                  onClick={() => setFontSize(size.id)}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <span style={{ fontSize: size.size }} className="font-medium">
                    Aa
                  </span>
                  <span className="text-sm">{size.name}</span>
                  <span className="text-xs text-muted-foreground">{size.size}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Font Family */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Font Family
          </CardTitle>
          <CardDescription>
            Choose a font family for the application
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {fontFamilies.map((font) => {
              const isSelected = fontFamily === font.id;
              return (
                <button
                  key={font.id}
                  onClick={() => setFontFamily(font.id)}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <span style={{ fontFamily: font.family }} className="text-xl font-medium">
                    Aa
                  </span>
                  <span className="text-sm font-medium">{font.name}</span>
                </button>
              );
            })}
          </div>
          
          {/* Font Preview */}
          <div className="mt-4 p-4 border rounded-lg">
            <Label className="text-sm font-medium mb-2 block">Preview</Label>
            <div 
              className="space-y-2"
              style={{ fontFamily: fontFamilies.find(f => f.id === fontFamily)?.family }}
            >
              <p className="text-2xl font-bold">The quick brown fox jumps over the lazy dog</p>
              <p className="text-base">Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump!</p>
              <p className="text-sm text-muted-foreground">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Display Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gauge className="h-5 w-5" />
            Display Options
          </CardTitle>
          <CardDescription>
            Customize the display behavior
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Compact Mode */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="text-sm font-medium">Compact Mode</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Reduce spacing and padding for a more compact view
              </p>
            </div>
            <button
              onClick={() => setCompactMode(!compactMode)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                compactMode ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  compactMode ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Animations */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label className="text-sm font-medium">Animations</Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Enable smooth transitions and animations
                </p>
              </div>
            </div>
            <button
              onClick={() => setAnimations(!animations)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                animations ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  animations ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Reset Button */}
      <div className="flex justify-end">
        <Button
          variant="outline"
          onClick={() => {
            setTheme('system');
            setSidebarColor('default');
            setAccentColor('blue');
            setFontSize('medium');
            setFontFamily('inter');
            setCompactMode(false);
            setAnimations(true);
          }}
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default AppearanceSettings;
