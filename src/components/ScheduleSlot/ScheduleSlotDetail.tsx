import { Schedule, ScheduleType } from '../../types/schedule'
import { Tag } from 'antd'
import { css } from '@emotion/react'

interface Props {
  schedules: Schedule[]
  totalDays: number
}

const getTypeColor = (type: ScheduleType) => {
  switch (type) {
    case '투어':
      return '#90caf9'
    case '마사지':
      return '#ffe082'
    case '차량':
      return '#b2dfdb'
    case '식사':
      return '#c8e6c9'
    case '쇼핑':
      return '#f8bbd0'
    case '비행':
      return '#e3f2fd'
    default:
      return '#e3f2fd'
  }
}

const ScheduleSlotDetail = ({ schedules, totalDays }: Props) => {
  console.log('ScheduleSlotDetail schedules:', schedules)
  console.log('ScheduleSlotDetail totalDays:', totalDays)

  const days = Array.from({ length: totalDays }, (_, i) => ({ day: i + 1 }))
  const dayNumbers = days.map((d) => d.day)

  return (
    <div css={WrapperCSS}>
      <div css={HeaderCSS}>
        <div css={TimeHeaderCSS}>시간</div>
        {days.map(({ day }) => (
          <div key={day} css={DayHeaderCSS}>
            DAY{day}
          </div>
        ))}
      </div>
      {[...Array(25).keys()].map((hour) => (
        <div key={hour} css={RowCSS}>
          <div css={TimeCellCSS}>{hour}:00</div>
          {dayNumbers.map((day) => {
            const blocks = schedules?.filter(
              (s) =>
                s.day === day &&
                parseInt(s.startTime.split(':')[0]) <= hour &&
                parseInt(s.startTime.split(':')[0]) + s.duration > hour,
            )

            // 현재 시간대의 겹침 감지
            const hasOverlap = Array.isArray(blocks) && blocks.length > 1

            return (
              <div
                key={day}
                css={DayCellCSS}
                style={{
                  background: hasOverlap
                    ? '#ffe6e6'
                    : Array.isArray(blocks) && blocks.length
                      ? '#e3f2fd'
                      : undefined,
                }}
              >
                {Array.isArray(blocks) &&
                  blocks.map((block, idx) => {
                    const startHour = parseInt(block.startTime.split(':')[0])
                    return (
                      startHour === hour && (
                        <div
                          key={block.id + idx}
                          css={BlockCSS}
                          style={{
                            background: hasOverlap
                              ? '#ff6b6b'
                              : getTypeColor(block.type as ScheduleType),
                            marginTop: idx > 0 ? 2 : 0,
                            opacity: hasOverlap ? 0.8 : 1,
                            color: hasOverlap ? '#ffffff' : '#000000',
                          }}
                        >
                          {block.title}{' '}
                          <Tag
                            color={hasOverlap ? 'red' : 'blue'}
                            style={{ marginLeft: 4 }}
                          >
                            {hasOverlap ? '겹침' : block.type}
                          </Tag>
                        </div>
                      )
                    )
                  })}
                {hasOverlap &&
                  Array.isArray(blocks) &&
                  !blocks.some(
                    (block) => parseInt(block.startTime.split(':')[0]) === hour,
                  ) && (
                    <Tag color="red" style={{ marginTop: 4 }}>
                      겹침
                    </Tag>
                  )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default ScheduleSlotDetail

const WrapperCSS = css`
  margin: 16px 0;
  min-width: 800px;
  overflow-x: auto;
`

const HeaderCSS = css`
  display: flex;
  border-bottom: 1px solid #eee;
  font-weight: 500;
`

const TimeHeaderCSS = css`
  width: 60px;
  text-align: center;
  background: #fafafa;
`

const DayHeaderCSS = css`
  flex: 1;
  text-align: center;
  background: #fafafa;
  border-left: 2px dotted #e0e0e0;
  font-weight: 600;
`

const RowCSS = css`
  display: flex;
  border-bottom: 1px solid #f5f5f5;
  min-height: 28px;
`

const TimeCellCSS = css`
  width: 60px;
  text-align: center;
  color: #888;
  font-size: 12px;
`

const DayCellCSS = css`
  flex: 1;
  text-align: center;
  border-left: 1px solid #f0f0f0;
  font-size: 13px;
  position: relative;
  min-height: 24px;
`

const BlockCSS = css`
  position: relative;
  margin-bottom: 2px;
  color: #222;
  border-radius: 4px;
  z-index: 1;
  font-weight: 500;
  padding: 2px;
`
