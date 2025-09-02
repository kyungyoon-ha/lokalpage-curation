import React from 'react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { fetchGetCuration } from '@/lib/curation'
import LoadingFullPage from '@/components/LoadingFullPage'
import CurationDetailLayout from './CurationDetailLayout'
import CurationDetailGuest from './CurationDetailGuest'
import CurationDetailCard from './CurationDetailCard'
import { fetchListCurationPackage } from '@/lib/curationPackage'

const CurationDetailPage: React.FC = () => {
  const router = useRouter()
  const curationId = router.query.curationId as string

  const {
    data: curationResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['curation', curationId],
    queryFn: () => fetchGetCuration({ curationId }),
    enabled: !!curationId,
  })

  const packageIds = curationResponse?.data?.packages.map((pkg) => pkg.id)

  const {
    data: curationPackagesResponse,
    isLoading: isCurationPackagesLoading,
  } = useQuery({
    queryKey: ['curation-packages', curationId, packageIds],
    queryFn: () => fetchListCurationPackage({ curationId, packageIds }),
    enabled: !!curationId && !!packageIds,
  })

  const curation = curationResponse?.data
  const packageDetails = curation?.packages || []
  const curationPackages = curationPackagesResponse?.data || []

  if (isLoading || isCurationPackagesLoading) return <LoadingFullPage />

  if (error || !curation) {
    return <div>존재하지 않는 큐레이션입니다.</div>
  }

  return (
    <CurationDetailLayout>
      <CurationDetailGuest curation={curation} />
      {packageDetails.map((pkg) => (
        <CurationDetailCard
          key={pkg.id}
          pkg={pkg}
          curationPackages={curationPackages.filter(
            (cp) => cp.packageId === pkg.id,
          )}
          curationId={curationId}
        />
      ))}
    </CurationDetailLayout>
  )
}

export default CurationDetailPage
