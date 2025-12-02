import { Container } from '@/components/container';

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container classname="min-h-screen p-4 md:p-10">
        <h1 className="text-primary text-2xl font-black tracking-tight md:text-4xl">
          Hello, there!
        </h1>
        <p className="text-secondary max-w-lg pt-4 md:text-sm">
          We are team noventra helping businesses to scale with our digitally provided solutions.
        </p>
      </Container>
    </div>
  );
}
