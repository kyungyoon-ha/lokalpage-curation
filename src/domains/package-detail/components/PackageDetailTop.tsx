import { Card, Row, Col, Tag, Typography, Space } from 'antd'
import Image from 'next/image'

const { Title, Paragraph } = Typography

interface Props {
  title: string
  description: string
  categorys: string[]
  thumbnailUrl: string
}

const PackageDetailTop = ({
  title,
  description,
  categorys,
  thumbnailUrl,
}: Props) => {
  return (
    <Card
      id="overview"
      bordered
      style={{
        width: '100%',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
        borderRadius: 12,
        border: '1px solid #f0f0f0',
      }}
    >
      <Row gutter={32} align="middle">
        <Col xs={24} md={8}>
          <Image
            src={thumbnailUrl}
            alt={title}
            width={0}
            height={0}
            sizes="100vw"
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: 12,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
          />
        </Col>
        <Col xs={24} md={16}>
          <Title level={2} style={{ marginBottom: 8, color: '#000000' }}>
            {title}
          </Title>
          <Space style={{ marginBottom: 12 }}>
            {categorys?.map((category, index) => (
              <Tag key={index} color="blue">
                {category}
              </Tag>
            ))}
          </Space>
          <Paragraph
            type="secondary"
            style={{
              margin: '8px 0 0 0',
              color: '#666666',
              fontSize: '16px',
              lineHeight: '1.6',
            }}
          >
            {description}
          </Paragraph>
        </Col>
      </Row>
    </Card>
  )
}

export default PackageDetailTop
