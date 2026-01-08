'use client';

import React, { useState } from 'react';
import { Container } from '../container';
import { Logo } from '../logo';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';

export const Navbar = () => {
  const navItems = [
    {
      title: 'services',
      href: '/services',
    },
    {
      title: 'industries',
      href: '/industries',
    },
    {
      title: 'portfolio',
      href: '/portfolio',
    },
    {
      title: 'about',
      href: '/about',
    },
    {
      title: 'blogs',
      href: '/blogs',
    },
  ];

  const [hovered, setHovered] = useState<number | null>(null);
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState<boolean>(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    // console.log('sY', latest);
    if (latest > 80) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <Container>
      <motion.nav
        animate={{
          boxShadow: scrolled ? 'var(--shadow-acternity)' : 'none',
          width: scrolled ? '80%' : '100%',
          y: scrolled ? 10 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: 'easeInOut',
        }}
        className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-[1200px] items-center justify-between rounded-lg px-4 py-2 backdrop-blur-3xl"
      >
        <Logo />
        <div className="flex items-center">
          {navItems.map((link, index) => (
            <Link
              className="relative px-2 py-1 text-sm"
              href={link.href}
              key={index}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === index && (
                <motion.span
                  layoutId="hovered-span"
                  className="absolute inset-0 h-full w-full rounded-md bg-neutral-200"
                />
              )}

              <span className="relative z-10">{link.title}</span>
            </Link>
          ))}
        </div>
      </motion.nav>
    </Container>
  );
};
