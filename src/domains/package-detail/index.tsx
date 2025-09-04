import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { Flex } from 'antd'
import PackageDetailTop from './components/PackageDetailTop'
import PackageDetailRecommendReason from './components/PackageDetailRecommendReason'
import usePackageDetail from './hooks/usePackageDetail'
import ScheduleSlot from '../../components/ScheduleSlot'
import PackageDetailInfo from './components/PackageDetailInfo'
import PackageDetailCoupon from './components/PackageDetailCoupon'
import PackageDetailLoading from './components/PackageDetailLoading'
import PackageDetailQuotation from '@/domains/package-detail/components/PackageDetailQuotation'
import PackageDetailHeader from '@/domains/package-detail/components/PackageDetailHeader'
import { useState } from 'react'
import PackageDetailSummary from '@/domains/package-detail/components/PackageDetailSummary'

const PackageDetail = () => {
  const router = useRouter()
  const packageId = router.query.packageId as string
  const curationId = router.query.curationId as string

  const [showSummary, setShowSummary] = useState(false)
  const { getPackageQuery, getCurationQuery, getScheduleQuery } =
    usePackageDetail({
      packageId,
      curationId,
    })

  const pkg = getPackageQuery.data?.data
  const curation = getCurationQuery.data?.data
  const schedules = getScheduleQuery.data?.data
  const coupons = pkg?.coupons || []

  if (
    getPackageQuery.isLoading ||
    getScheduleQuery.isLoading ||
    getCurationQuery.isLoading
  )
    return <PackageDetailLoading />
  if (
    getPackageQuery.isError ||
    getScheduleQuery.isError ||
    getCurationQuery.isError
  )
    return <div css={WrapperCSS}>Error</div>
  if (!pkg) return <div css={WrapperCSS}>Package not found</div>
  if (!curation) return <div css={WrapperCSS}>Curation not found</div>
  if (!schedules) return <div css={WrapperCSS}>Schedules not found</div>

  return (
    <>
      <PackageDetailHeader
        pkg={pkg}
        schedules={schedules}
        setShowSummary={setShowSummary}
        showSummary={showSummary}
      />

      {!showSummary ? (
        <Flex css={WrapperCSS} vertical gap={24} align="center">
          <PackageDetailTop
            title={pkg.title}
            description={pkg.description}
            categorys={pkg.categorys}
            thumbnailUrl={pkg.thumbnailUrl}
          />
          <PackageDetailRecommendReason recommendReason={pkg.recommendReason} />
          <ScheduleSlot totalDays={pkg.duration} schedules={schedules} />
          <PackageDetailInfo schedules={schedules} totalDays={pkg.duration} />
          <PackageDetailCoupon coupons={coupons} />
          <PackageDetailQuotation coupons={coupons} />
        </Flex>
      ) : (
        <PackageDetailSummary curation={curation} coupons={coupons} />
      )}
    </>
  )
}

export default PackageDetail

const WrapperCSS = css`
  max-width: 1000px;
  margin: 40px auto;
  padding: 24px;
`
