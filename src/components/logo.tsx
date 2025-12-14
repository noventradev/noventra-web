import { cn } from '@/lib/utils';

export const Logo = ({ classname }: { classname?: string }) => {
  return (
    <div className={cn('px-4 py-2', classname)}>
      <span className="text-2xl leading-7 font-bold text-neutral-800">
        <span className="inline-block -skew-x-15 bg-violet-500 px-1 text-white">
          <span className="inline-block skew-x-15">N</span>
        </span>
        oventra
      </span>
    </div>
  );
};
