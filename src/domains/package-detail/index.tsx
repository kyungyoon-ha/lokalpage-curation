import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { Flex } from 'antd'
import PackageDetailTop from './components/PackageDetailTop'
import PackageDetailRecommendReason from './components/PackageDetailRecommendReason'
import usePackageDetail from './hooks/usePackageDetail'
import PackageDetailSchedule from './components/PackageDetailSchedule'
import PackageDetailInfo from './components/PackageDetailInfo'
import PackageDetailCoupon from './components/PackageDetailCoupon'
import PackageDetailLoading from './components/PackageDetailLoading'
// import PackageDetailQuotation from './components/PackageDetailQuotation'
import PackageDetailQuotation2 from '@/domains/package-detail/components/PackageDetailQuotation2'

const PackageDetail = () => {
  const router = useRouter()
  const { id } = router.query

  const { getPackageQuery, getScheduleQuery, listCouponQuery } =
    usePackageDetail({
      id: id as string,
    })

  const pkg = getPackageQuery.data?.data
  const schedules = getScheduleQuery.data?.data
  const coupons = listCouponQuery.data?.data || []

  if (
    getPackageQuery.isLoading ||
    getScheduleQuery.isLoading ||
    listCouponQuery.isLoading
  )
    return <PackageDetailLoading />
  if (
    getPackageQuery.isError ||
    getScheduleQuery.isError ||
    listCouponQuery.isError
  )
    return <div css={WrapperCSS}>Error</div>
  if (!pkg) return <div css={WrapperCSS}>Package not found</div>
  if (!schedules) return <div css={WrapperCSS}>Schedules not found</div>

  return (
    <Flex css={WrapperCSS} vertical gap={24}>
      <PackageDetailTop
        title={pkg.title}
        description={pkg.description}
        categorys={pkg.categorys}
        thumbnailUrl={pkg.thumbnailUrl}
      />
      <PackageDetailRecommendReason recommendReason={pkg.recommendReason} />
      <PackageDetailSchedule totalDays={pkg.duration} schedules={schedules} />
      <PackageDetailInfo schedules={schedules} totalDays={pkg.duration} />
      <PackageDetailCoupon coupons={coupons} />
      {/* <PackageDetailQuotation coupons={coupons} /> */}
      <PackageDetailQuotation2 coupons={coupons} />
    </Flex>
  )
}

export default PackageDetail

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
