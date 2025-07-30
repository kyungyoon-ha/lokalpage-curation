import { Schedule } from '../../../types/schedule'
import { Tag, Timeline, Typography } from 'antd'
import { css } from '@emotion/react'
import productItinerary from '../../../data/productItinerary'

const { Text } = Typography

interface Props {
  schedule: Schedule
}

const PackageDetailScheduleSummaryCard = ({ schedule }: Props) => {
  const productId = schedule.productId
  const itinerary = productItinerary[productId]?.itinerary || []

  const formatTime = (timeString: string) => {
    const timeMatch = timeString.match(/^(\d{2}:\d{2})/)
    return timeMatch ? timeMatch[1] : ''
  }

  const formatActivity = (timeString: string) => {
    const activityMatch = timeString.match(/^\d{2}:\d{2}\s+(.+)/)
    return activityMatch ? activityMatch[1] : timeString
  }

  const getActivityType = (activity: string) => {
    const lowerActivity = activity.toLowerCase()
    if (lowerActivity.includes('픽업') || lowerActivity.includes('드랍'))
      return 'transport'
    if (
      lowerActivity.includes('식사') ||
      lowerActivity.includes('브런치') ||
      lowerActivity.includes('컵라면')
    )
      return 'meal'
    if (
      lowerActivity.includes('투어') ||
      lowerActivity.includes('오리엔테이션')
    )
      return 'info'
    if (lowerActivity.includes('샤워') || lowerActivity.includes('정비'))
      return 'rest'
    return 'activity'
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'transport':
        return 'blue'
      case 'meal':
        return 'green'
      case 'info':
        return 'purple'
      case 'rest':
        return 'orange'
      default:
        return 'geekblue'
    }
  }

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
          <Text
            strong
            style={{ display: 'block', marginBottom: 12, color: '#1890ff' }}
          >
            📋 상세 일정
          </Text>
          <Timeline
            items={itinerary.map((item) => {
              const activityType = getActivityType(item)
              return {
                color: getActivityColor(activityType),
                children: (
                  <div css={TimelineItemCSS}>
                    <div css={TimeCSS}>{formatTime(item)}</div>
                    <div css={ActivityCSS}>{formatActivity(item)}</div>
                  </div>
                ),
              }
            })}
          />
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
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`

const HeaderCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`

const ItineraryCSS = css`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
`

const TimelineItemCSS = css`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`

const TimeCSS = css`
  font-weight: 600;
  color: #1890ff;
  font-size: 13px;
  min-width: 45px;
`

const ActivityCSS = css`
  flex: 1;
  font-size: 13px;
  line-height: 1.4;
  color: #333;
`
