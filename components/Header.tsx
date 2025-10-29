import React from 'react';
import { View, User } from '../types';
import { LogoIcon, ShortenIcon, DashboardIcon, SignOutIcon } from './icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  user: User;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, user, onSignOut }) => {
  const baseButtonClasses = "flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-purple";
  const activeButtonClasses = "bg-brand-purple text-white";
  const inactiveButtonClasses = "text-brand-extralight bg-brand-card hover:bg-brand-border";

  return (
    <header className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-10">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-brand-border">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-brand-purple" />
            <span className="text-2xl font-bold text-white">Zeroleak</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-4">
              <button
                onClick={() => setCurrentView('shorten')}
                className={`${baseButtonClasses} ${currentView === 'shorten' ? activeButtonClasses : inactiveButtonClasses}`}
              >
                <ShortenIcon className="h-5 w-5" />
                <span>Shorten</span>
              </button>
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`${baseButtonClasses} ${currentView === 'dashboard' ? activeButtonClasses : inactiveButtonClasses}`}
              >
                <DashboardIcon className="h-5 w-5" />
                <span>Dashboard</span>
              </button>
            </div>
            <div className="flex items-center gap-2 sm:border-l sm:border-brand-border sm:pl-4">
                <span className="hidden lg:inline text-sm text-brand-light truncate max-w-xs">{user.email}</span>
                <button
                  onClick={onSignOut}
                  className="p-2 rounded-full text-brand-light hover:bg-brand-card hover:text-white transition-colors"
                  aria-label="Sign out"
                >
                    <SignOutIcon className="h-5 w-5" />
                </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
