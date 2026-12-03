import { permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Szolgáltatások',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ReferencesPage() {
  permanentRedirect('/szolgaltatasok');
}
