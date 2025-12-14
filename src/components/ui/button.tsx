import { cn } from '@/lib/utils';
import React from 'react';

export const Button = ({ classname, btntext }: { classname?: string; btntext: string }) => {
  return (
    <button
      className={cn(
        'cursor-pointer rounded-md bg-violet-500 text-white transition-all duration-300 hover:translate-x-1',
        classname
      )}
    >
      {btntext}
    </button>
  );
};
