'use client';

import React from 'react';
import { getIconForUrl } from '@/components/icons';

interface TabIconProps {
  url: string;
  className?: string;
}

export const TabIcon: React.FC<TabIconProps> = ({ url, className = '' }) => {
  return (
    <span className={`shrink-0 text-gray-500 ${className}`}>
      {getIconForUrl(url)}
    </span>
  );
};
