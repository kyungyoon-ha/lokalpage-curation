import { Typography, List, Spin, Flex } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchGetProductDetail } from '@/lib/productDetail'

const { Title } = Typography

interface Props {
  productId: number
}

const PackageDetailScheduleSummaryProvided = ({ productId }: Props) => {
  const { data, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchGetProductDetail({ productId }),
  })

  const productDetail = data?.productDetail

  if (isLoading) return <Spin size="large" />
  if (!productDetail) return <div>상품 정보를 불러올 수 없습니다.</div>

  return (
    <Flex vertical style={{ width: '100%' }} gap={16}>
      <Flex vertical style={{ width: '100%' }}>
        <Title level={5} style={{ marginBottom: 8 }}>
          포함 사항
        </Title>
        {productDetail.includes && productDetail.includes.length > 0 ? (
          <List
            size="small"
            dataSource={productDetail.includes}
            renderItem={(item) => (
              <List.Item style={{ padding: '4px 0', fontSize: '12px' }}>
                <span style={{ color: '#52c41a', marginRight: 8 }}>✓</span>
                {item}
              </List.Item>
            )}
          />
        ) : (
          <div style={{ color: '#999', fontStyle: 'italic' }}>
            포함 사항이 없습니다.
          </div>
        )}
      </Flex>
      <Flex vertical>
        <Title level={5} style={{ marginBottom: 8 }}>
          미포함 사항
        </Title>
        {productDetail.nonIncludes && productDetail.nonIncludes.length > 0 && (
          <List
            size="small"
            dataSource={productDetail.nonIncludes}
            renderItem={(item) => (
              <List.Item style={{ padding: '4px 0', fontSize: '12px' }}>
                <span style={{ color: '#f5222d', marginRight: 8 }}>✗</span>
                {item}
              </List.Item>
            )}
          />
        )}
      </Flex>
    </Flex>
  )
}

export default PackageDetailScheduleSummaryProvided
