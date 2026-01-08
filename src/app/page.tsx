'use client';

import { Container } from '@/components/container';
import { CTA } from '@/components/cta';
import { Button } from '@/components/ui/button';
import { ChevronRightArrow } from '@/illustrations/icons';
import { Blogs } from '@/sections/home/blogs';
import { Experience } from '@/sections/home/experience';
import { Portfolio } from '@/sections/home/portfolio';
import { Servcies } from '@/sections/home/services';
import { WhatWeDo } from '@/sections/home/what-we-do';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <Container classname="min-h-screen  md:pt-10 divide-neutral-300 divide-y">
      <section className="flex min-h-screen max-w-7xl items-center justify-start px-12">
        <div className="w-2xl">
          <p className="w-fit rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-1">
            <motion.span
              className="bg-linear-to-r from-violet-900 via-violet-400 to-violet-800 bg-clip-text text-transparent"
              animate={{ backgroundPositionX: ['100%', '-100%'] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                backgroundSize: '200% 100%',
              }}
            >
              For fast moving engineering teams
            </motion.span>
          </p>

          <h1 className="text-primary mt-4 text-3xl font-medium tracking-tight md:text-4xl lg:text-6xl">
            New Minds.
            <br />
            Timeless Standards
          </h1>
          <p className="text-secondary mt-6 max-w-lg md:text-sm">
            We may be new, but our approach isn&apos;t naive. Noventra stands for disciplined
            development, guided by enduring engineering principles.
          </p>
          <Button classname="px-4 py-2 mt-6 flex items-center justify-center gap-2">
            Explore more
            <ChevronRightArrow className="size-4" />
          </Button>
        </div>
        <div className="">
          <p className="text-secondary text-4xl">Micro Interactions here</p>
        </div>
      </section>
      {/* What we do/could do section*/}
      <WhatWeDo />
      {/* What services do we offer */}
      <Servcies />
      {/* What we have done - Portfolio projects demo */}
      <Portfolio />
      {/* Metriculated data of us/company */}
      <Experience />
      {/* Blog/Insight section */}
      <Blogs />
      {/* CTA */}
      <CTA />
      {/* footer  */}
    </Container>
  );
}
