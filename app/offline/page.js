import Offline from '@/components/pages/Offline';

export const metadata = {
  title: 'Offline',
  description: 'You are offline. Cached pages of the Shu\'a Imaging demo still work.',
};

export default function Page() {
  return <Offline />;
}
