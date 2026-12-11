import ServiceDetail from '@/components/pages/ServiceDetail';
import { serviceBySlug, services } from '@/lib/data';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return { title: 'Scan' };
  return {
    title: service.en,
    description: `${service.en} at Shu'a Imaging: what it is for, how to prepare, what happens on the day, duration, report time and demo price range.`,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}
