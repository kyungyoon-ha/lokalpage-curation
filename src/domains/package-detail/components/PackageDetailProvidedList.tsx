import useListProducts from '@/hooks/useListProducts'
import PackageDetailProvidedCard from './PackageDetailProvidedCard'
import { Card, Spin, Typography, Divider } from 'antd'
import { Fragment } from 'react'

const { Title } = Typography

interface Props {
  productIds: number[]
}

const PackageDetailProvidedList = ({ productIds }: Props) => {
  const {
    listProductsQuery: { data, isLoading },
    listProductsMap,
  } = useListProducts({ productIds })

  if (productIds.length === 0) return null
  if (isLoading) return <Spin size="large" />
  if (!data) return <div>상품 정보를 불러올 수 없습니다.</div>

  return (
    <Card
      bordered
      style={{
        marginBottom: 24,
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      <Title level={4} style={{ marginBottom: 24, color: '#1a1a1a' }}>
        포함된 상품
      </Title>
      {productIds.map((productId, index) => (
        <Fragment key={productId}>
          <PackageDetailProvidedCard
            index={index}
            productId={productId}
            product={listProductsMap[productId]}
          />
          {index < productIds.length - 1 && (
            <Divider style={{ margin: '24px 0' }} />
          )}
        </Fragment>
      ))}
    </Card>
  )
}

export default PackageDetailProvidedList
