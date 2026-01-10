'use client';

import { motion } from 'motion/react';

export default function ServiceClient({ slug }: { slug: string }) {
  const paramSlug = slug.replace(/-/g, ' ');

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mx-auto max-w-4xl space-y-6"
    >
      <motion.h1 layout className="text-3xl font-semibold">
        {paramSlug}
      </motion.h1>

      <motion.p layout className="text-neutral-600">
        Detailed information about this service will go here.
      </motion.p>
    </motion.section>
  );
}
