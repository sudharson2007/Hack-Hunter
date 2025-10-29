import React, { useState, useEffect, useMemo } from 'react';
import { Link, User, View } from './types';
import Header from './components/Header';
import DashboardPage from './components/DashboardPage';
import ShortenPage from './components/ShortenPage';
import AuthPage from './components/AuthPage';

const generateDummyData = (): Link[] => {
  const now = new Date();
  const pastDate1 = new Date();
  pastDate1.setFullYear(now.getFullYear() - 1);
  const futureDate1 = new Date();
  futureDate1.setFullYear(now.getFullYear() + 1);
  const futureDate2 = new Date();
  futureDate2.setFullYear(now.getFullYear() + 2);

  return [
    {
      id: '1',
      longUrl: 'https://react.dev/learn',
      shortUrl: 'https://qlink.io/hJkL8f',
      clicks: 124,
      createdAt: new Date().toISOString(),
      expiresAt: futureDate1.toISOString(),
    },
    {
      id: '2',
      longUrl: 'https://tailwindcss.com/docs/utility-first',
      shortUrl: 'https://qlink.io/pYT5rE',
      clicks: 356,
      createdAt: new Date().toISOString(),
      expiresAt: futureDate2.toISOString(),
    },
    {
      id: '3',
      longUrl: 'https://www.typescriptlang.org/docs/',
      shortUrl: 'https://qlink.io/aBcDeF',
      clicks: 89,
      createdAt: new Date().toISOString(),
      expiresAt: pastDate1.toISOString(),
    }
  ];
};

const App: React.FC = () => {
  const [isRedirecting, setIsRedirecting] = useState(() => window.location.hash.startsWith('#/'));
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [links, setLinks] = useState<Link[]>([]);

  // Client-side redirect handler
  useEffect(() => {
    if (!isRedirecting) return;

    const hash = window.location.hash.replace('#/', '');
    if (hash) {
      try {
        const allUsers = JSON.parse(localStorage.getItem('users') || '{}');
        let foundLink: Link | null = null;
        let ownerEmail: string | null = null;

        for (const email in allUsers) {
          const userLinksData = localStorage.getItem(`quicklinks_${email}`);
          if (userLinksData) {
            const userLinks: Link[] = JSON.parse(userLinksData);
            const link = userLinks.find(l => l.shortUrl.endsWith(hash));
            if (link) {
              foundLink = link;
              ownerEmail = email;
              break;
            }
          }
        }

        if (foundLink && ownerEmail) {
          const isExpired = foundLink.expiresAt ? new Date(foundLink.expiresAt) < new Date() : false;
          if (isExpired) {
            alert('This link has expired.');
            window.location.hash = '';
            setIsRedirecting(false);
            return;
          }

          const ownerLinksData = localStorage.getItem(`quicklinks_${ownerEmail}`);
          if (ownerLinksData) {
            let ownerLinks: Link[] = JSON.parse(ownerLinksData);
            ownerLinks = ownerLinks.map(l =>
              l.id === foundLink!.id ? { ...l, clicks: l.clicks + 1 } : l
            );
            localStorage.setItem(`quicklinks_${ownerEmail}`, JSON.stringify(ownerLinks));
          }
          window.location.replace(foundLink.longUrl);
        } else {
          alert('Link not found.');
          window.location.hash = '';
          setIsRedirecting(false);
        }
      } catch (e) {
        console.error('Error handling redirect:', e);
        alert('An error occurred while trying to redirect.');
        window.location.hash = '';
        setIsRedirecting(false);
      }
    } else {
      setIsRedirecting(false);
    }
  }, [isRedirecting]);

  // Check for logged in user on mount
  useEffect(() => {
    if (isRedirecting) return;

    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        const currentUser = JSON.parse(storedUser);
        setUser(currentUser);
        const userLinks = localStorage.getItem(`quicklinks_${currentUser.email}`);
        setLinks(userLinks ? JSON.parse(userLinks) : []);
      }
    } catch (error) {
      console.error("Error reading user from localStorage", error);
    }
  }, [isRedirecting]);

  // Save links to localStorage when they change
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem(`quicklinks_${user.email}`, JSON.stringify(links));
      } catch (error) {
        console.error("Error writing links to localStorage", error);
      }
    }
  }, [links, user]);

  const handleSignUp = (email: string) => {
    try {
      const existingUsers = JSON.parse(localStorage.getItem('users') || '{}');
      if (existingUsers[email]) {
        alert('User with this email already exists. Please sign in.');
        return;
      }
      const newUser = { email };
      existingUsers[email] = newUser;
      localStorage.setItem('users', JSON.stringify(existingUsers));
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      setUser(newUser);
      const dummyData = generateDummyData();
      setLinks(dummyData);
    } catch (error) {
      console.error("Sign up error", error);
      alert('An error occurred during sign up.');
    }
  };

  const handleSignIn = (email: string) => {
    try {
      const existingUsers = JSON.parse(localStorage.getItem('users') || '{}');
      if (!existingUsers[email]) {
        alert('No account found with this email. Please sign up.');
        return;
      }
      const currentUser = existingUsers[email];
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      setUser(currentUser);
      const userLinks = localStorage.getItem(`quicklinks_${currentUser.email}`);
      setLinks(userLinks ? JSON.parse(userLinks) : []);
      setView('dashboard');
    } catch (error) {
      console.error("Sign in error", error);
      alert('An error occurred during sign in.');
    }
  };

  const handleSignOut = () => {
    try {
      localStorage.removeItem('currentUser');
      setUser(null);
      setLinks([]);
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  const addLink = (longUrl: string, expirationDays: number | null) => {
    const randomString = Math.random().toString(36).substring(2, 8);
    const newLink: Link = {
      id: new Date().getTime().toString(),
      longUrl,
      shortUrl: `https://qlink.io/${randomString}`,
      clicks: 0,
      createdAt: new Date().toISOString(),
      expiresAt: expirationDays ? new Date(new Date().getTime() + expirationDays * 24 * 60 * 60 * 1000).toISOString() : null,
    };
    setLinks(prevLinks => [newLink, ...prevLinks]);
    setView('dashboard');
  };

  const memoizedLinks = useMemo(() => links, [links]);

  if (isRedirecting) {
    return (
      <div className="min-h-screen bg-brand-dark text-brand-extralight font-sans flex items-center justify-center">
        <div className="text-center p-4">
          <h1 className="text-3xl font-bold text-white">Redirecting...</h1>
          <p className="mt-2 text-brand-light">Please wait while we take you to your destination.</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage onSignIn={handleSignIn} onSignUp={handleSignUp} />;
  }

  return (
    <div className="min-h-screen bg-brand-dark text-brand-extralight font-sans">
      <Header currentView={view} setCurrentView={setView} user={user} onSignOut={handleSignOut} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'dashboard' ? (
          <DashboardPage links={memoizedLinks} />
        ) : (
          <ShortenPage onShorten={addLink} />
        )}
      </main>
      <footer className="text-center py-6 text-brand-light text-sm">
        Powered by React & Tailwind CSS. Designed for modern web experiences.
      </footer>
    </div>
  );
};

export default App;
