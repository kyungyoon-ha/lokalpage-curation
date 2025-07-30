import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { useQuery } from '@tanstack/react-query'
import { Flex } from 'antd'
import PackageDetailTop from './components/PackageDetailTop'
import PackageDetailRecommendReason from './components/PackageDetailRecommendReason'
import PackageDetailProvidedList from './components/PackageDetailProvidedList'

const PackageDetail = () => {
  const router = useRouter()
  const { id } = router.query

  const { data, isLoading, isError } = useQuery({
    queryKey: ['package', id],
    queryFn: () =>
      fetch(`http://localhost:3000/api/packages/${id}`).then((res) =>
        res.json(),
      ),
    enabled: !!id,
  })

  const pkg = data?.data

  if (isLoading) return <div css={WrapperCSS}>Loading...</div>
  if (isError) return <div css={WrapperCSS}>Error</div>
  if (!pkg) return <div css={WrapperCSS}>Package not found</div>

  return (
    <Flex css={WrapperCSS} vertical gap={24}>
      <PackageDetailTop
        title={pkg.title}
        description={pkg.description}
        categorys={pkg.categorys}
        thumbnailUrl={pkg.thumbnailUrl}
      />
      <PackageDetailRecommendReason recommendReason={pkg.recommendReason} />
      {/* <PackageDetailSchedule schedule={pkg.schedule} /> */}
      <PackageDetailProvidedList productIds={pkg.scheduleIds} />
    </Flex>
  )
}

export default PackageDetail

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
