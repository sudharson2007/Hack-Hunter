import React, { useState } from 'react';
import { Link } from '../types';
import { CopyIcon } from './icons';

interface LinkItemProps {
  link: Link;
}

const LinkItem: React.FC<LinkItemProps> = ({ link }) => {
  const [copied, setCopied] = useState(false);

  const isExpired = link.expiresAt ? new Date(link.expiresAt) < new Date() : false;

  const handleCopy = () => {
    navigator.clipboard.writeText(link.shortUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getShortCode = (url: string) => url.split('/').pop() || '';

  return (
    <div className="bg-brand-card rounded-lg p-4 sm:p-6 shadow-md transition-all hover:shadow-lg hover:ring-1 hover:ring-brand-border">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-grow overflow-hidden">
          <p className="text-brand-extralight truncate" title={link.longUrl}>
            {link.longUrl}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <a href={`#/${getShortCode(link.shortUrl)}`} target="_blank" rel="noopener noreferrer" className="text-brand-purple font-semibold hover:underline">
              {link.shortUrl}
            </a>
            <button onClick={handleCopy} className="text-brand-light hover:text-white transition-colors">
              <CopyIcon className="h-4 w-4" />
            </button>
            {copied && <span className="text-sm text-green-400">Copied!</span>}
          </div>
        </div>
        <div className="flex items-center justify-between sm:justify-end sm:gap-8 gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-brand-border">
          <div className="text-center sm:text-right">
            <p className="text-xl sm:text-2xl font-bold text-white">{link.clicks}</p>
            <p className="text-xs text-brand-light">Clicks</p>
          </div>
          <div className="text-center sm:text-right">
            {isExpired ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/20 text-red-400">
                Expired
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                Active
              </span>
            )}
            <p className="text-xs text-brand-light mt-1">Expires on {formatDate(link.expiresAt)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkItem;
