import CenterDetail from '@/components/pages/CenterDetail';
import { centerBySlug, centers } from '@/lib/data';

export function generateStaticParams() {
  return centers.map((center) => ({ slug: center.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const center = centerBySlug(slug);
  if (!center) return { title: 'Center' };
  return {
    title: center.name.en,
    description: `${center.name.en} in ${center.area.en}: machine list, opening hours and the scans offered. Demo data.`,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <CenterDetail slug={slug} />;
}
