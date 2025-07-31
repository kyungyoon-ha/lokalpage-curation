import { Schedule } from '../../../types/schedule'
import { Tag, Typography, Flex } from 'antd'
import { css } from '@emotion/react'
import productItinerary from '../../../data/productItinerary'
import { useState } from 'react'
import { Product } from '@/protocol/proto-typescript/it/lokalpage/tour/message/v1/product'
import PackageDetailScheduleSummaryTimeline from './PackageDetailScheduleSummaryTimeline'
import PackageDetailScheduleSummaryProvided from './PackageDetailScheduleSummaryProvided'
import PackageDetailScheduleSummaryImages from './PackageDetailScheduleSummaryImages'

const { Text } = Typography

interface Props {
  schedule: Schedule
  product: Product
}

const PackageDetailScheduleSummaryCard = ({ schedule, product }: Props) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const productId = Number(schedule.productId)
  const itinerary = productItinerary[productId]?.itinerary || []

  return (
    <div css={WrapperCSS}>
      <div css={HeaderCSS}>
        <div>
          <strong>{schedule.title}</strong>
          <Tag color="blue" style={{ marginLeft: 8 }}>
            {schedule.type}
          </Tag>
        </div>
        <div style={{ color: '#666', fontSize: 12 }}>
          {schedule.startTime} ~ {schedule.duration}시간
        </div>
      </div>

      {schedule.description && (
        <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
          {schedule.description}
        </div>
      )}

      {itinerary.length > 0 && (
        <div css={ItineraryCSS}>
          <div
            css={CollapseHeaderCSS}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Text strong style={{ color: '#1890ff', cursor: 'pointer' }}>
              📋 {isExpanded ? '접기 ▼' : '상세보기 ▶'}
            </Text>
          </div>
          {isExpanded && (
            <Flex vertical style={{ width: '100%' }} gap={16}>
              <PackageDetailScheduleSummaryImages
                galleryImageUrls={product.galleryImageUrls}
              />
              <Flex css={ResponsiveCSS}>
                <PackageDetailScheduleSummaryTimeline itinerary={itinerary} />
                <PackageDetailScheduleSummaryProvided productId={productId} />
              </Flex>
            </Flex>
          )}
        </div>
      )}
    </div>
  )
}

export default PackageDetailScheduleSummaryCard

const WrapperCSS = css`
  margin-bottom: 16px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #1890ff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`

const HeaderCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  /* background: #e3f2fd; */
`

const ItineraryCSS = css`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
`

const CollapseHeaderCSS = css`
  margin-bottom: 12px;
  padding: 8px 0;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
    border-radius: 4px;
  }
`

const ResponsiveCSS = css`
  @media (max-width: 768px) {
    flex-direction: column;
  }
`
