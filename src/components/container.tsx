import { cn } from '@/lib/utils';
import React from 'react';

export const Container = ({
  children,
  classname,
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return (
    <div className={cn('mx-auto w-full max-w-7xl border-x border-neutral-300 bg-white', classname)}>
      {children}
    </div>
  );
};
