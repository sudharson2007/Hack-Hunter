
import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  description: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description }) => {
  return (
    <div className="bg-brand-card rounded-lg p-6 shadow-lg">
      <p className="text-sm font-medium text-brand-light uppercase tracking-wider">{title}</p>
      <p className="text-4xl font-bold text-white mt-2">{value}</p>
      <p className="text-sm text-brand-light mt-1">{description}</p>
    </div>
  );
};

export default StatCard;
