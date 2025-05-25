
import React from 'react';
import { NavItem, Theme } from './types';

export const APP_NAME = "Fluir Bem";

export const FluirBemLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4FD1C5', stopOpacity: 1 }} /> 
        <stop offset="100%" style={{ stopColor: '#63B3ED', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="20" fill="url(#logoGradient)" />
    <path d="M50,30 A20,20 0 0,1 70,50" stroke="url(#logoGradient)" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M50,30 Q30,40 35,60 T50,70" stroke="url(#logoGradient)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8"/>
    <path d="M50,70 Q70,60 65,40 T50,30" stroke="url(#logoGradient)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8"/>
    {/* Subtle 'A' like form */}
    <path d="M42,58 L50,42 L58,58" strokeWidth="3.5" strokeLinecap="round" fill="none" className="stroke-white dark:stroke-gray-300 opacity-75"/>
    <line x1="45" y1="52" x2="55" y2="52" strokeWidth="3.5" strokeLinecap="round" className="stroke-white dark:stroke-gray-300 opacity-75"/>
  </svg>
);


// Icons (simple examples)
const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.5 1.5 0 012.122 0l8.954 8.955M11.25 3.75v5.093A1.5 1.5 0 0012.75 10.5h3.75M3.75 21V9.75M20.25 21V9.75" />
  </svg>
);

const MovementIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
);

const DiaryIcon = (props: React.SVGProps<SVGSVGElement>) => (
 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

const EducationIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
  </svg>
);

const CalmMindIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5c0 7.142-7.5 11.25-7.5 11.25S6 17.642 6 10.5a4.5 4.5 0 119 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5h.008v.008H12v-.008z" />
  </svg>
);

const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h12A2.25 2.25 0 0020.25 14.25V3M3.75 14.25v-1.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V14.25m-4.5 0v3.75c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V14.25m0-4.5h9M3.75 6.75h16.5M3.75 9.75h16.5" />
  </svg>
);

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Início', path: '/', icon: (props) => <HomeIcon {...props} /> },
  // Fix: Ensure the span icon for 'onboarding' correctly uses props conforming to NavItem.icon type.
  // The function receives React.SVGProps<SVGSVGElement> but renders a span.
  // We only use className from props to avoid type conflicts with other SVG-specific props.
  { id: 'onboarding', label: 'Onboarding', path: '/onboarding', icon: (props: React.SVGProps<SVGSVGElement>) => <span className={props.className}>🚀</span> },
  { id: 'movement', label: 'Movimento Guiado', path: '/movimento-guiado', icon: (props) => <MovementIcon {...props} /> },
  { id: 'diary', label: 'Meu Diário', path: '/meu-diario', icon: (props) => <DiaryIcon {...props} /> },
  { id: 'prevention', label: 'Prevenção & Educação', path: '/prevencao-educacao', icon: (props) => <EducationIcon {...props} /> },
  { id: 'calm', label: 'Mente Calma', path: '/mente-calma', icon: (props) => <CalmMindIcon {...props} /> },
  { id: 'dashboard', label: 'Painel', path: '/painel', icon: (props) => <DashboardIcon {...props} /> },
];

export const THEME_STORAGE_KEY = 'fluir-bem-theme';

export const COLORS = {
  teal: '#4FD1C5',
  sereneBlue: '#63B3ED',
  mintGreen: '#5DECA2',
  lightGray: '#E2E8F0',
  darkGray: '#2D3748',
  white: '#FFFFFF',
  black: '#000000',
  textLight: '#1A202C', // For light mode text
  textDark: '#F7FAFC', // For dark mode text
  bgLight: '#FFFFFF',
  bgDark: '#1A202C', // A bit darker than darkGray for main bg
  primaryAccent: 'var(--color-brand-primary)', // Teal by default
  secondaryAccent: 'var(--color-brand-secondary)', // Serene Blue by default
};

// Apply colors using CSS variables for dynamic theming
export function applyThemeColors(theme: Theme) {
  const root = document.documentElement;
  if (theme === Theme.Dark) {
    root.style.setProperty('--color-brand-primary', COLORS.teal); // Keep teal prominent
    root.style.setProperty('--color-brand-secondary', COLORS.sereneBlue);
    root.style.setProperty('--color-brand-background', COLORS.bgDark);
    root.style.setProperty('--color-brand-text', COLORS.textDark);
    root.style.setProperty('--color-brand-muted-text', COLORS.lightGray);

  } else {
    root.style.setProperty('--color-brand-primary', COLORS.teal);
    root.style.setProperty('--color-brand-secondary', COLORS.sereneBlue);
    root.style.setProperty('--color-brand-background', COLORS.bgLight);
    root.style.setProperty('--color-brand-text', COLORS.textLight);
    root.style.setProperty('--color-brand-muted-text', '#4A5568'); // A darker muted text for light mode
  }
}

export const DEFAULT_THEME = Theme.Light;
