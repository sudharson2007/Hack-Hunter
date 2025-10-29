
import React, { useState } from 'react';
import { LinkIcon } from './icons';

interface ShortenPageProps {
  onShorten: (longUrl: string, expirationDays: number | null) => void;
}

const expirationOptions = [
  { label: '1 Day', value: 1 },
  { label: '7 Days', value: 7 },
  { label: '30 Days', value: 30 },
  { label: '1 Year', value: 365 },
  { label: 'Never', value: null },
];

const ShortenPage: React.FC<ShortenPageProps> = ({ onShorten }) => {
  const [longUrl, setLongUrl] = useState('');
  const [expiration, setExpiration] = useState<string>(expirationOptions[0].value?.toString() ?? 'null');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (longUrl.trim()) {
      try {
        new URL(longUrl); // Validate URL format
        const expValue = expiration === 'null' ? null : parseInt(expiration, 10);
        onShorten(longUrl.trim(), expValue);
        setLongUrl('');
      } catch (error) {
        alert('Please enter a valid URL.');
      }
    }
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-brand-card rounded-xl shadow-2xl p-8 sm:p-12">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Create a Short Link</h1>
            <p className="text-brand-light">Paste your long URL below to make it short, sweet, and trackable.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-10 space-y-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-brand-light" />
              </div>
              <input
                type="url"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="https://example.com/very-long-url-to-shorten"
                required
                className="w-full bg-brand-dark border border-brand-border text-brand-extralight rounded-md pl-12 pr-4 py-3 focus:ring-2 focus:ring-brand-purple focus:border-brand-purple transition"
              />
            </div>
            
            <div>
              <label htmlFor="expiration" className="block text-sm font-medium text-brand-light mb-2">Link Expiration</label>
              <div className="relative">
                <select
                  id="expiration"
                  value={expiration}
                  onChange={(e) => setExpiration(e.target.value)}
                  className="w-full appearance-none bg-brand-dark border border-brand-border text-brand-extralight rounded-md pl-4 pr-10 py-3 focus:ring-2 focus:ring-brand-purple focus:border-brand-purple transition"
                >
                  {expirationOptions.map(option => (
                    <option key={option.label} value={option.value ?? 'null'}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-brand-light">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-purple text-white font-bold py-3 px-4 rounded-md hover:bg-brand-purple-hover transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-card focus:ring-brand-purple disabled:opacity-50"
              disabled={!longUrl.trim()}
            >
              Shorten URL
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ShortenPage;
