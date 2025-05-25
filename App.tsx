
import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Routes, Route, Link, useLocation, NavLink } from 'react-router-dom';
import { Theme, NavItem as NavItemType } from './types';
import { NAV_ITEMS, THEME_STORAGE_KEY, APP_NAME, DEFAULT_THEME, FluirBemLogo, applyThemeColors, COLORS } from './constants';
import { ThemeToggle, Logo, IconWrapper } from './components/common/UIComponents';

// Import Page Components
import HomePage from './pages/HomePage';
import OnboardingPage from './pages/OnboardingPage';
import GuidedMovementPage from './pages/GuidedMovementPage';
import PainDiaryPage from './pages/PainDiaryPage';
import PreventionEducationPage from './pages/PreventionEducationPage';
import CalmMindPage from './pages/CalmMindPage';
import UserDashboardPage from './pages/UserDashboardPage';
import PlaceholderPage from './pages/PlaceholderPage';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

const AppProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    return storedTheme || DEFAULT_THEME;
  });
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    applyThemeColors(theme);
    if (theme === Theme.Dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === Theme.Light ? Theme.Dark : Theme.Light;
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
      return newTheme;
    });
  };
  
  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, isSidebarOpen, toggleSidebar, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
};

const Header: React.FC = () => {
  const { toggleSidebar } = useAppContext();
  return (
    <header className="bg-white dark:bg-brand-dark-gray shadow-md sticky top-0 z-40 h-16 flex items-center px-4 sm:px-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="text-gray-500 dark:text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary lg:hidden mr-3"
            aria-label="Toggle sidebar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <div className="hidden lg:block">
            <Logo showText={false} />
          </div>
           <h1 className="text-xl font-semibold text-brand-text dark:text-white ml-2 lg:ml-0">{/* Current Page Title could go here */}</h1>
        </div>
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          {/* User Profile Dropdown placeholder */}
          <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
            FB
          </div>
        </div>
      </div>
    </header>
  );
};

const SidebarNavItem: React.FC<{ item: NavItemType }> = ({ item }) => {
  const { setSidebarOpen } = useAppContext();
  const location = useLocation();
  const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));

  return (
    <li>
      <NavLink
        to={item.path}
        onClick={() => setSidebarOpen(false)} // Close sidebar on navigation (for mobile)
        className={({ isActive: navIsActive }) => // Use NavLink's isActive for precise matching
          `flex items-center p-3 rounded-lg hover:bg-brand-teal/20 dark:hover:bg-brand-teal/30 transition-colors duration-150 group ${
            navIsActive ? 'bg-brand-teal/20 dark:bg-brand-teal/30 text-brand-primary dark:text-brand-teal font-semibold' : 'text-gray-700 dark:text-gray-300'
          }`
        }
      >
        {item.icon && <IconWrapper className={`w-6 h-6 mr-3 ${isActive ? 'text-brand-primary dark:text-brand-teal' : 'text-gray-500 dark:text-gray-400 group-hover:text-brand-primary dark:group-hover:text-brand-teal'}`}>{item.icon({ className: 'w-full h-full' })}</IconWrapper>}
        <span className="text-sm">{item.label}</span>
      </NavLink>
    </li>
  );
};

const Sidebar: React.FC = () => {
  const { isSidebarOpen, toggleSidebar } = useAppContext();
  return (
    <>
      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 lg:hidden" 
          onClick={toggleSidebar}
          aria-hidden="true"
        ></div>
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-brand-dark-gray border-r border-gray-200 dark:border-gray-700 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" onClick={() => toggleSidebar()} className="flex-shrink-0">
            <Logo />
          </Link>
          <button onClick={toggleSidebar} className="lg:hidden text-gray-500 dark:text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          <ul>
            {NAV_ITEMS.map((item) => (
              <SidebarNavItem key={item.id} item={item} />
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} {APP_NAME}.
          </p>
        </div>
      </aside>
    </>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-800 p-4 sm:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/movimento-guiado" element={<GuidedMovementPage />} />
              <Route path="/meu-diario" element={<PainDiaryPage />} />
              <Route path="/prevencao-educacao" element={<PreventionEducationPage />} />
              <Route path="/mente-calma" element={<CalmMindPage />} />
              <Route path="/painel" element={<UserDashboardPage />} />
              {/* Fallback for other modules or a 404 */}
              <Route path="/conexao-profissional" element={<PlaceholderPage title="Conexão Profissional" message="Funcionalidade de conexão com profissionais em desenvolvimento." />} />
              <Route path="*" element={<PlaceholderPage title="Página não encontrada" message="A página que você está procurando não existe." />} />
            </Routes>
          </main>
        </div>
      </div>
    </AppProvider>
  );
};

export default App;
