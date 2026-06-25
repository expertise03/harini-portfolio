'use client';

import dynamic from 'next/dynamic';

const FlyingButterfly = dynamic(
  () => import('./FlyingButterfly'),
  { ssr: false, loading: () => null }
);

export default function FlyingButterflyWrapper() {
  return <FlyingButterfly />;
}
