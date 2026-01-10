import React from 'react';
import { SectionHeading } from './section-heading';
import { Button } from './ui/button';

export const CTA = () => {
  return (
    <section className="p-12">
      <div className="flex justify-around">
        <SectionHeading text="Plan the Present. Build the Future." />
        <Button>Let&apos;s discuss</Button>
      </div>
    </section>
  );
};
