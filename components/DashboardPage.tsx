
import React from 'react';
import { Link } from '../types';
import StatCard from './StatCard';
import LinkItem from './LinkItem';

interface DashboardPageProps {
  links: Link[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ links }) => {
  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
  const activeLinks = links.filter(link => !link.expiresAt || new Date(link.expiresAt) > new Date()).length;

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold text-white mb-6">Performance Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="TOTAL LINKS" value={totalLinks} description="Links created all time" />
          <StatCard title="TOTAL CLICKS" value={totalClicks} description="Clicks across all links" />
          <StatCard title="ACTIVE LINKS" value={activeLinks} description="Links that are not expired" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Your Links</h2>
        <div className="space-y-4">
          {links.length > 0 ? (
            links.map(link => <LinkItem key={link.id} link={link} />)
          ) : (
            <div className="bg-brand-card rounded-lg p-8 text-center text-brand-light">
              <h3 className="text-xl font-medium text-white">No links yet!</h3>
              <p className="mt-2">Click the "Shorten" button to create your first short link.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
