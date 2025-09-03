import { css } from '@emotion/react'
import { useQuery } from '@tanstack/react-query'
import { fethListSchedule } from '@/lib/schedule'
import { CurationPackage } from '@/types/curationPackage'
import { Flex, Button } from 'antd'
import useListProducts from '@/hooks/useListProducts'
import CurationPriceTableDelete from './CurationPriceTableDelete'
import { THEME } from '@/styles/colors'

interface Props {
  packageId: string
  curationPackages: CurationPackage[]
  onEditCurationPackage: (curationPackage: CurationPackage) => void
}

const CurationPriceTableRecommend = ({
  packageId,
  curationPackages,
  onEditCurationPackage,
}: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  const schedules = data?.data || []
  const scheduleProductIds = schedules
    .map((s) => Number(s.productId))
    .filter(Boolean)
  const curationPackagesWithProductId = curationPackages
    .map((cp) => ({ ...cp, productId: Number(cp.productId) }))
    .filter(Boolean)

  const { listProductsQuery, listProductsMap } = useListProducts({
    productIds: [
      ...scheduleProductIds,
      ...curationPackagesWithProductId.map((cp) => cp.productId),
    ],
  })

  if (isLoading || listProductsQuery.isLoading) return <div>Loading...</div>
  if (isError || listProductsQuery.isError) return <div>Error</div>
  if (!schedules) return <div>No schedule</div>

  // 스케줄에는 있지만 curationPackages에는 없는 productId (추가 권장)
  const recommendAdd = scheduleProductIds.filter(
    (id) => !curationPackagesWithProductId.some((cp) => cp.productId === id),
  )

  // curationPackages에는 있지만 스케줄에는 없는 productId (제거 권장)
  const recommendRemove = curationPackagesWithProductId
    .filter((cp) => !scheduleProductIds.includes(cp.productId))
    .filter((cp) => !!cp.productId)

  if (recommendAdd.length === 0 && recommendRemove.length === 0) return

  return (
    <div css={WrapperCSS}>
      <div css={TitleCSS}>💡 가격추가 체크 사항</div>

      {recommendAdd.length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>
            추가 권장: 스케줄에 등록된 상품들은 금액 추가가 필요합니다.
          </div>
          <Flex gap={8}>
            {recommendAdd.map((productId) => (
              <Button
                key={productId}
                type="primary"
                size="small"
                style={{ marginBottom: 4 }}
                onClick={() => {
                  onEditCurationPackage({
                    id: '',
                    curationId: '',
                    packageId,
                    productId: productId.toString(),
                    amount: 1,
                    deposit: 0,
                    balance: 0,
                    title: '',
                    description: '',
                    createdAt: '',
                    updatedAt: '',
                  })
                }}
              >
                + {listProductsMap[productId]?.name}
              </Button>
            ))}
          </Flex>
        </div>
      )}

      {recommendRemove.length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>
            제거 권장(일정에 없음):
          </div>
          <Flex gap={8}>
            {recommendRemove.map((cp) => (
              <CurationPriceTableDelete
                key={cp.id}
                curationPackageId={cp.id}
                title={`${listProductsMap[cp.productId]?.name} x`}
              />
            ))}
          </Flex>
        </div>
      )}
    </div>
  )
}

export default CurationPriceTableRecommend

const WrapperCSS = css`
  padding: 16px 20px;
  border-radius: 8px;
  border: 1px solid ${THEME.curation.border};
  margin-bottom: 16px;
`

const TitleCSS = css`
  color: ${THEME.curation.primary};
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 12px;
`
