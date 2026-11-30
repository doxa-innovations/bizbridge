import type { Metadata } from 'next'
import { SectorsBrowseFeature, type SectorsBrowseSearchParams } from '@/features/sectors/browse'

export const metadata: Metadata = {
  title: 'Browse business sectors in Ethiopia',
  description:
    'Search legacy business classifications and source activity codes. Explore historical authority references, then confirm the current requirements for your business and location.',
}

export const revalidate = 3600

// Keep this route without an automatic loading.tsx boundary. Next 15's
// aliased-prefetch path can strand query-only transitions in that boundary
// after the RSC response completes (vercel/next.js#86151). Keep the current
// results visible until the next search is ready instead.

export default async function SectorBrowserPage({
  searchParams,
}: {
  searchParams: Promise<SectorsBrowseSearchParams>
}) {
  const sp = await searchParams
  return <SectorsBrowseFeature basePath="/sectors" searchParams={sp} />
}
