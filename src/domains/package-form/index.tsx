import React from 'react'
import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { useQuery } from '@tanstack/react-query'
import LoadingFullPage from '@/components/LoadingFullPage'
import PackageFormBasic from './components/PackageFormBasic'
import { useState } from 'react'
import { Flex } from 'antd'
import PackageFormNav from './components/PackageFormNav'
import PackageFormSchedule from './components/PackageFormSchedule'
import { fetchGetPackage } from '@/lib/package'

const PackageForm: React.FC = () => {
  const router = useRouter()
  const packageId = router.query.packageId as string

  const [step, setStep] = useState<'basic' | 'schedule' | 'price'>('schedule')

  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-package', packageId],
    queryFn: () => fetchGetPackage({ packageId }),
    enabled: !!packageId,
  })

  const packageData = data?.data

  if (isLoading) return <LoadingFullPage />
  if (isError) return <div>Error</div>

  return (
    <Flex vertical gap={32} css={WrapperCSS}>
      <PackageFormNav step={step} setStep={setStep} isEdit={!!packageId} />
      {step === 'basic' && <PackageFormBasic packageData={packageData} />}
      {step === 'schedule' && (
        <PackageFormSchedule
          totalDays={packageData?.duration}
          packageId={packageId}
        />
      )}
      {step === 'price' && null}
    </Flex>
  )
}

export default PackageForm

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
