'use client';

import dynamic from 'next/dynamic';

const CinematicLayer = dynamic(
  () => import('@/components/CinematicLayer/CinematicLayer'),
  { ssr: false, loading: () => null }
);

const VideoIntro = dynamic(
  () => import('@/components/Hero/VideoIntro'),
  { ssr: false, loading: () => null }
);

export default function ClientShell() {
  return (
    <>
      <CinematicLayer />
      <VideoIntro />
    </>
  );
}
