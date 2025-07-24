import { Typography, List, Spin, Row, Col, Image, Tag } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchGetProductDetail } from '@/lib/productDetail'
import { Product } from '@/protocol/proto-typescript/it/lokalpage/tour/message/v1/product'

const { Title, Paragraph } = Typography

interface Props {
  productId: number
  product: Product
  index: number
}

const PackageDetailProvidedCard = ({ productId, product, index }: Props) => {
  const { data, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchGetProductDetail({ productId }),
  })

  const productDetail = data?.productDetail

  if (isLoading) return <Spin size="large" />
  if (!productDetail) return <div>상품 정보를 불러올 수 없습니다.</div>

  return (
    <Row gutter={16} align="top">
      <Col xs={24} md={8}>
        {/* 번호와 썸네일 이미지 */}
        <div
          style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}
        >
          <Tag
            color="blue"
            style={{
              marginRight: 12,
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 'bold',
            }}
          >
            {index + 1}
          </Tag>
          <Title level={5} style={{ margin: 0 }}>
            {product.title}
          </Title>
        </div>

        {product.thumbnailImageUrls &&
          product.thumbnailImageUrls.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <Image
                src={product.thumbnailImageUrls[0]}
                alt={product.title}
                width={200}
                height={150}
                style={{
                  borderRadius: 8,
                  objectFit: 'cover',
                }}
              />
            </div>
          )}

        <Paragraph style={{ fontSize: '14px', color: '#666', margin: 0 }}>
          {product.description}
        </Paragraph>
      </Col>

      <Col xs={24} md={16}>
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
      </Col>
    </Row>
  )
}

export default PackageDetailProvidedCard
