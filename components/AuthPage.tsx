import React, { useState } from 'react';
import { LogoIcon } from './icons';

interface AuthPageProps {
  onSignIn: (email: string) => void;
  onSignUp: (email: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onSignIn, onSignUp }) => {
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address.');
        return;
    }
    setError('');
    if (isSigningUp) {
      onSignUp(email);
    } else {
      onSignIn(email);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-dark px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center items-center gap-3 mb-8">
            <LogoIcon className="h-10 w-10 text-brand-purple" />
            <span className="text-4xl font-bold text-white">QuickLink</span>
        </div>
        <div className="bg-brand-card rounded-xl shadow-2xl p-8 sm:p-10">
          <h1 className="text-2xl font-bold text-center text-white mb-2">
            {isSigningUp ? 'Create an Account' : 'Sign In'}
          </h1>
          <p className="text-brand-light text-center mb-6">
            {isSigningUp ? 'to start shortening links' : 'to access your dashboard'}
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-light">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-dark border border-brand-border text-brand-extralight rounded-md px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-brand-purple transition"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-brand-light">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isSigningUp ? "new-password" : "current-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-brand-dark border border-brand-border text-brand-extralight rounded-md px-3 py-2 focus:ring-2 focus:ring-brand-purple focus:border-brand-purple transition"
                />
              </div>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-purple hover:bg-brand-purple-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-card focus:ring-brand-purple"
              >
                {isSigningUp ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-brand-light">
              {isSigningUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSigningUp(!isSigningUp);
                  setError('');
                }}
                className="font-medium text-brand-purple hover:underline"
              >
                {isSigningUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      </div>
      <footer className="absolute bottom-0 text-center py-6 text-brand-light text-sm">
        Powered by React & Tailwind CSS. Designed for modern web experiences.
      </footer>
    </div>
  );
};

export default AuthPage;
