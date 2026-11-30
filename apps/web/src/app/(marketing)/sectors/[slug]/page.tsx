import type { Metadata } from 'next'
import { humanizeSectorName } from '@/lib/humanize-sector-name'
import {
  SectorDetailFeature,
  fetchSectorForMetadata,
} from '@/features/sectors/detail'

// The shared detail includes the current user's bookmark state. Render at
// request time so authentication is never evaluated inside ISR generation.
export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const sector = await fetchSectorForMetadata(slug)
  if (!sector) return { title: 'Sector not found' }
  const cleanName = humanizeSectorName(sector.mor_code, sector.name_en)
  return {
    title: `${cleanName} · Source code ${sector.mor_code}`,
    description:
      sector.description_short ??
      `Explore the legacy source classification for ${cleanName}, code ${sector.mor_code}. Confirm current requirements before applying.`,
  }
}

export default async function SectorDetailPage({ params }: PageProps) {
  const { slug } = await params
  return <SectorDetailFeature slug={slug} basePath="/sectors" />
}
