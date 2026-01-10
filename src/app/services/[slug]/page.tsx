import { Container } from '@/components/container';
import ServiceClient from './service-client';

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <Container classname="md:pt-20 min-h-screen">
      <ServiceClient slug={slug} />
    </Container>
  );
}
