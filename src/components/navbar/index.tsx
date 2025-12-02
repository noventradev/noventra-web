'use client';

import React, { useState } from 'react';
import { Container } from '../container';
import { Logo } from '../logo';
import Link from 'next/link';
import { motion } from 'motion/react';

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

  return (
    <Container>
      <nav className="flex items-center justify-between px-4 py-4">
        <Logo classname="ml-10" />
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
                  className="absolute inset-0 h-full w-full rounded-md bg-neutral-100"
                />
              )}

              <span className="relative z-10">{link.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </Container>
  );
};
