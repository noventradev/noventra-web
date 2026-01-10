import { cn } from '@/lib/utils';
import React from 'react';

export const Button = ({
  classname,
  children,
}: {
  classname?: string;
  children: React.ReactNode;
}) => {
  return (
    <button
      className={cn(
        'cursor-pointer rounded-md bg-violet-500 px-4 py-2 text-white transition-all duration-300 hover:translate-x-1',
        classname
      )}
    >
      {children}
    </button>
  );
};
