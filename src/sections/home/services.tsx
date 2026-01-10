import { SectionHeading } from '@/components/section-heading';
import { slugify } from '@/lib/slugify';
import Link from 'next/link';

export const Servcies = () => {
  return (
    <section className="p-12">
      <SectionHeading text="What are our offerings" classname="mb-10" />
      <div>
        <div className="my-5 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard title="Gen AI Strategy & Consulting" />
          <ServiceCard title="AI Agent Development" />
          <ServiceCard title="Custom Application Development" />
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ title }: { title: string }) => {
  const slug = slugify(title);

  return (
    <div className="flex flex-col rounded-2xl bg-neutral-100 px-4 py-6">
      <div className="h-60"></div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">{title}</h2>
        <Link
          href={`/services/${slug}`}
          className="cursor-pointer rounded-full border border-neutral-400 px-3 py-1 text-xl font-normal transition-all duration-300 hover:scale-105 active:scale-105"
        >
          +
        </Link>
      </div>
    </div>
  );
};
