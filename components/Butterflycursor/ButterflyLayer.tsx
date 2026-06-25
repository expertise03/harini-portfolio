'use client';

import dynamic from 'next/dynamic';

const ButterflyyCursor = dynamic(
  () => import('./Butterflycursor'),
  { ssr: false, loading: () => null }
);

export default function ButterflyLayer() {
  return <ButterflyyCursor />;
}
