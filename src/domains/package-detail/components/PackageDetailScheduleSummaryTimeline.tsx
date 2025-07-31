import { Timeline, Flex, Typography } from 'antd'
import { css } from '@emotion/react'

interface Props {
  itinerary: string[]
}

const { Title } = Typography

const PackageDetailScheduleSummaryTimeline = ({ itinerary }: Props) => {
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
    <Flex vertical style={{ width: '100%' }}>
      <Title level={5} style={{ marginBottom: 8 }}>
        상세 일정
      </Title>
      <Timeline
        style={{ width: '100%', marginTop: '12px' }}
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
    </Flex>
  )
}

export default PackageDetailScheduleSummaryTimeline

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
