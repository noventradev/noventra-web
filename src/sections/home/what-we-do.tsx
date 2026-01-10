import React from 'react';
import { SectionHeading } from '@/components/section-heading';
import { cn } from '@/lib/utils';
import { Diamond, FigmaSVG, InProgress, UserModification } from '@/illustrations/icons';

export const WhatWeDo = () => {
  return (
    <section className="px-12">
      <div className="flex flex-col gap-4">
        <div className="my-10 flex flex-col gap-6">
          <SectionHeading
            text="How we design/manage solutions around your problems"
            classname="max-w-4xl"
          />
          <p className="max-w-3xl font-medium text-neutral-600">
            We collaborate with your team to turn complex requirements into well-structured,
            scalable software using clear timelines, continuous communication, and measurable
            outcomes.
          </p>
        </div>
        <div className="grid h-full w-full grid-cols-1 divide-x divide-neutral-200 border-y border-neutral-200 md:grid-cols-2">
          <div className="m-0 p-0">
            <div className="p-4 md:p-8">
              <h2 className="text-lg font-bold text-neutral-700">Manage projects end-to-end</h2>
              <CardDescription classname="mb-4">
                Consolidate specs, milestones, tasks, and other documentation in one centralized
                location.
              </CardDescription>
            </div>
            <SkeletonOne />
          </div>
          <div className="">
            <div className="p-4 md:p-8">
              <h2 className="text-lg font-bold text-neutral-700">Project updates</h2>
              <CardDescription>
                Communicate progress and project health with built-in project updates.
              </CardDescription>
            </div>
            <SkeletonTwo />
          </div>
        </div>
      </div>
    </section>
  );
};

export const CardDescription = ({
  children,
  classname,
}: {
  children: React.ReactNode;
  classname?: string;
}) => {
  return <p className={cn('mt-2 max-w-sm text-neutral-500', classname)}>{children}</p>;
};

export const SkeletonOne = () => {
  return (
    <div className="relative h-80 overflow-hidden sm:h-60 md:h-80">
      <div className="absolute inset-x-10 flex h-full w-full flex-col rounded-tl-3xl border-t border-l border-neutral-200 bg-linear-to-br from-neutral-100 via-neutral-50 to-neutral-200 px-8 pt-6 shadow-md">
        <h2 className="mb-5 text-base font-medium text-neutral-700">Project Overview</h2>
        <div className="flex flex-col gap-3">
          <div className="flex gap-10">
            <p className="text-sm text-neutral-500">Properties</p>
            <div className="flex items-center gap-2">
              <InProgress className="size-4 text-amber-600" />
              <p className="text-sm text-neutral-500">In Progress</p>
            </div>
          </div>
          <div className="flex gap-10">
            <p className="text-sm text-neutral-500">Resources</p>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 rounded-md bg-neutral-200 px-2 py-1">
                <FigmaSVG className="size-4" />
                <p className="text-sm">Explorations</p>
              </div>
              <div className="flex items-center gap-2 rounded-md bg-neutral-200 px-2 py-1">
                <UserModification className="size-4 text-green-700" />
                <p className="text-sm">User Modifications</p>
              </div>
            </div>
          </div>
          <div className="flex gap-10">
            <p className="text-sm text-neutral-500">Milestones</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Diamond className="size-3 text-green-500" />
                <p className="text-sm text-neutral-500">Design Review complete 100%</p>
              </div>
              <div className="flex items-center gap-2">
                <Diamond className="size-3 text-green-500" />
                <p className="text-sm text-neutral-500">Internal Alpha 100%</p>
              </div>
              <div className="flex items-center gap-2">
                <Diamond className="size-3 text-yellow-500" />
                <p className="text-sm text-neutral-500">GA 25% of 53</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonTwo = () => {
  return (
    <div className="relative mx-auto h-64 max-w-xs perspective-[2000px]">
      <div className="relative h-30 w-full">
        <div
          className="absolute inset-0 z-30 transform-[skewY(-4deg)_rotateX(-14deg)_rotateY(20deg)_translateZ(var(--z))_translateX(var(--x))_translateY(var(--y))] rounded-3xl bg-neutral-200 p-4 shadow-xl transition-[transform,background] duration-320 ease-[cubic-bezier(.25,.46,.45,.94)] transform-3d"
          style={
            {
              '--z': '40px',
              '--x': '20px',
              '--y': '120px',
            } as React.CSSProperties
          }
        >
          <h3 className="my-2 text-sm font-medium">On Track</h3>
          <p className="mb-5 text-sm text-neutral-600">We are ready to launch on Thursday.</p>
          <p className="mt-2 text-xs text-neutral-500">8th Sept</p>
        </div>
        <div
          className="absolute inset-0 z-20 transform-[skewY(-4deg)_rotateX(-14deg)_rotateY(20deg)_translateZ(var(--z))_translateX(var(--x))_translateY(var(--y))] rounded-3xl bg-neutral-300 p-4 shadow-lg transition-[transform,background] duration-320 ease-[cubic-bezier(.25,.46,.45,.94)] transform-3d"
          style={
            {
              '--z': '20px',
              '--x': '0px',
              '--y': '80px',
            } as React.CSSProperties
          }
        >
          <h3 className="my-2 text-sm font-medium">At Risk</h3>
        </div>
        <div
          className="absolute inset-0 z-10 transform-[skewY(-4deg)_rotateX(-14deg)_rotateY(20deg)_translateZ(var(--z))_translateX(var(--x))_translateY(var(--y))] rounded-3xl bg-neutral-400 p-4 shadow-md transition-[transform,background] duration-320 ease-[cubic-bezier(.25,.46,.45,.94)] transform-3d"
          style={
            {
              '--z': '0px',
              '--x': '-20px',
              '--y': '40px',
            } as React.CSSProperties
          }
        >
          <h3 className="my-2 text-sm font-medium">Off Track</h3>
        </div>
      </div>
    </div>
  );
};
