import { cn } from '@/lib/utils';
import React from 'react';

export const SectionHeading = ({ text, classname }: { text: string; classname?: string }) => {
  return (
    <h2 className={cn('text-primary text-4xl font-medium tracking-tight', classname)}>{text}</h2>
  );
};
