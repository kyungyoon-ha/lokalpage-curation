import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { Divider } from 'antd'
import { css } from '@emotion/react'
import { fetchGetCurationPackage } from '@/lib/curationPackage'
import PackageDetailSummaryLayout from '@/domains/package-detail/components/PackageDetailSummaryLayout'
import PackageDetailSummaryInfo from '@/domains/package-detail/components/PackageDetailSummaryInfo'
import PackageDetailSummaryAccount from '@/domains/package-detail/components/PackageDetailSummaryAccount'
import PackageDetailSummaryPrice from '@/domains/package-detail/components/PackageDetailSummaryPrice'
import PackageDetailSummaryCoupon from '@/domains/package-detail/components/PackageDetailSummaryCoupon'
import { Coupon } from '@/types/coupon'
import PackageDetailSummaryTotal from '@/domains/package-detail/components/PackageDetailSummaryTotal'

interface Props {
  curation: Curation
  coupons: Coupon[]
}

const PackageDetailSummary = ({ curation, coupons }: Props) => {
  const router = useRouter()
  const curationId = router.query.curationId as string
  const packageId = router.query.packageId as string

  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-curation-package', curationId, packageId],
    queryFn: () => fetchGetCurationPackage({ curationId, packageId }),
    enabled: !!curationId && !!packageId,
  })

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>

  const curationPackages = data?.data || []

  if (curationPackages.length === 0) {
    return null
  }

  return (
    <PackageDetailSummaryLayout>
      <PackageDetailSummaryInfo curation={curation} />
      <Divider css={MainDividerCSS} />
      <PackageDetailSummaryPrice curationPackages={curationPackages} />

      <PackageDetailSummaryCoupon coupons={coupons} />

      <Divider css={MainDividerCSS} />
      <PackageDetailSummaryTotal
        curationPackages={curationPackages}
        coupons={coupons}
      />
      <Divider css={MainDividerCSS} />
      <PackageDetailSummaryAccount />
    </PackageDetailSummaryLayout>
  )
}

export default PackageDetailSummary

const MainDividerCSS = css`
  margin: 30px 0;
  border-color: #d9d9d9;
`
