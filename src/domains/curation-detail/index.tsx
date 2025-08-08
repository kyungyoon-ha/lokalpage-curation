import React from 'react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { fetchGetCuration } from '@/lib/curation'
import LoadingFullPage from '@/components/LoadingFullPage'
import CurationDetailLayout from './CurationDetailLayout'
import CurationDetailGuest from './CurationDetailGuest'
import CurationDetailCard from './CurationDetailCard'

const CurationDetailPage: React.FC = () => {
  const router = useRouter()
  const { id } = router.query

  const {
    data: curationResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['curation', id],
    queryFn: () => fetchGetCuration({ curationId: String(id) }),
    enabled: !!id,
  })

  const curation = curationResponse?.data
  const packageDetails = curation?.packages || []

  if (isLoading) return <LoadingFullPage />

  if (error || !curation) {
    return <div>존재하지 않는 큐레이션입니다.</div>
  }

  return (
    <CurationDetailLayout>
      <CurationDetailGuest curation={curation} />
      {packageDetails.map((pkg) => (
        <CurationDetailCard key={pkg.id} pkg={pkg} coupons={[]} />
      ))}
    </CurationDetailLayout>
  )
}

export default CurationDetailPage
