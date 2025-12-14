import React from 'react';
import { SectionHeading } from '@/components/section-heading';

export const WhatWeDo = () => {
  return (
    <section className="px-12 py-12">
      <div className="flex max-w-4xl flex-col gap-4">
        <SectionHeading text="Shaping the future of retail, manufacturing, and distribution companies." />
        <p className="text-secondary max-w-4xl text-lg tracking-tight">
          We are constantly pushing the boundaries of technology to craft innovative solutions that
          redefine industry standards, proven by successful partnerships with sector pioneers and
          emerging enterprises.
        </p>
      </div>
    </section>
  );
};
