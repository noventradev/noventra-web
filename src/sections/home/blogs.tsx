import { SectionHeading } from '@/components/section-heading';
import { ChevronRightArrow } from '@/illustrations/icons';
import Image from 'next/image';

export const Blogs = () => {
  const insights = [
    {
      id: '1',
      image: '/card.png',
      title: 'Build what customers really want',
      description: 'Customer requests',
    },
    {
      id: '2',
      image: '/card.png',
      title: 'Ship faster with confidence',
      description: 'Engineering velocity',
    },
    {
      id: '3',
      image: '/card.png',
      title: 'Ship faster with confidence',
      description: 'Engineering velocity',
    },
    {
      id: '4',
      image: '/card.png',
      title: 'Ship faster with confidence',
      description: 'Engineering velocity',
    },
    {
      id: '5',
      image: '/card.png',
      title: 'Ship faster with confidence',
      description: 'Engineering velocity',
    },
  ];
  return (
    <section className="px-12 pb-12">
      <div className="my-10 flex flex-col gap-4">
        <SectionHeading text="Read our Insights" />
        <p className="text-secondary max-w-md">
          Expand the capabilities of the Linear system with a wide variety of integrations that keep
          everyone in your organization aligned and focused.
        </p>
      </div>
      <InsightsCarousel insights={insights} />
    </section>
  );
};
interface InsightCardProps {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export const InsightCard = ({ image, title, subtitle }: InsightCardProps) => {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white">
      <div className="aspect-4/3 overflow-hidden rounded-t-xl mask-b-from-50%">
        <Image src={image} className="object-cover" height={400} width={300} alt={title} />
      </div>
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-secondary mt-1 text-sm">{subtitle}</p>
          <h3 className="text-primary text-sm font-semibold">{title}</h3>
        </div>
        <div className="group rounded-full border border-neutral-300 px-2 py-2 transition-all duration-300 hover:bg-neutral-100">
          <ChevronRightArrow className="text-secondary scale-1.05 size-4 duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  );
};
interface Insight {
  id: string;
  image: string;
  title: string;
  description: string;
}

interface Props {
  insights: Insight[];
}

export function InsightsCarousel({ insights }: Props) {
  return (
    <section>
      <div className="grid auto-cols-[85%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[45%] md:auto-cols-[30%] lg:auto-cols-[24%]">
        {insights.map((insight) => (
          <InsightCard
            key={insight.id}
            id={insight.id}
            image={insight.image}
            title={insight.title}
            subtitle={insight.description}
          />
        ))}
      </div>
    </section>
  );
}
