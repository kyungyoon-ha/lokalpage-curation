import { Schedule, ScheduleType } from '../../types/schedule'
import { Tag } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { css } from '@emotion/react'
import ScheduleSlotDetailLayout from './ScheduleSlotDetailLayout'
import useScheduleModal from './useScheduleModal'
import ScheduleSlotDetailFormModal from './ScheduleSlotDetailFormModal'
import { defaultValuesScheduleForm } from './ScheduleSlotDetailFormModal'

interface Props {
  schedules: Schedule[]
  totalDays: number
  isEditable: boolean
}

const ScheduleSlotDetail = ({ schedules, totalDays, isEditable }: Props) => {
  const days = Array.from({ length: totalDays }, (_, i) => ({ day: i + 1 }))
  const dayNumbers = days.map((d) => d.day)

  const {
    editingSchedule,
    isModalVisible,
    isCreateMode,
    onEditSchedule,
    onCreateSchedule,
    onModalCancel,
  } = useScheduleModal()

  return (
    <ScheduleSlotDetailLayout days={days}>
      <ScheduleSlotDetailFormModal
        visible={isModalVisible}
        onCancel={onModalCancel}
        schedule={editingSchedule}
        isCreate={isCreateMode}
      />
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
                  ...getCellBackgroundStyle(hasOverlap, blocks, hour),
                  cursor: isEditable ? 'pointer' : 'default',
                }}
                onClick={() => {
                  if (!isEditable) return

                  if (
                    hasOverlap &&
                    Array.isArray(blocks) &&
                    blocks.length > 0
                  ) {
                    // 겹치는 스케줄이 있는 경우 첫 번째 스케줄을 편집
                    onEditSchedule(blocks[0])
                  } else if (Array.isArray(blocks) && blocks.length > 0) {
                    // 단일 스케줄이 있는 경우 해당 스케줄을 편집
                    onEditSchedule(blocks[0])
                  } else {
                    // 스케줄이 없는 경우 새로 생성
                    onCreateSchedule({
                      ...defaultValuesScheduleForm,
                      day,
                      startTime: `${hour}:00`,
                    })
                  }
                }}
              >
                {Array.isArray(blocks) &&
                  blocks.map((block, idx) => {
                    const startHour = parseInt(block.startTime.split(':')[0])
                    return (
                      startHour === hour && (
                        <div
                          key={block.id + idx}
                          css={BlockCSS(hasOverlap)}
                          style={{ marginTop: idx > 0 ? 2 : 0 }}
                        >
                          {block.title}{' '}
                          <Tag
                            color={hasOverlap ? 'red' : 'blue'}
                            style={{ marginLeft: 4 }}
                          >
                            {hasOverlap
                              ? '겹침'
                              : `${
                                  getTypeColor(block.type as ScheduleType).icon
                                } ${block.type}`}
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
                {/* 빈 셀에 + 아이콘 표시 */}
                {isEditable &&
                  (!Array.isArray(blocks) || blocks.length === 0) && (
                    <div css={PlusIconCSS}>
                      <PlusOutlined />
                    </div>
                  )}
              </div>
            )
          })}
        </div>
      ))}
    </ScheduleSlotDetailLayout>
  )
}

export default ScheduleSlotDetail

const getTypeColor = (type: ScheduleType) => {
  switch (type) {
    case '투어':
      return { main: '#3B82F6', sub: '#DBEAFE', icon: '🤿' } // 하늘색/파랑: 모험, 하늘, 자유
    case '마사지':
      return { main: '#10B981', sub: '#D1FAE5', icon: '💆‍♂️' } // 초록: 휴식, 힐링
    case '차량':
      return { main: '#6B7280', sub: '#E5E7EB', icon: '🚗' } // 다크그레이: 도로, 메탈, 기계
    case '식사':
      return { main: '#0EA5E9', sub: '#BAE6FD', icon: '🍽️' }
    case '쇼핑':
      return { main: '#8B5CF6', sub: '#EDE9FE', icon: '🛍️' } // 보라: 트렌디함, 다양함
    case '비행':
      return { main: '#F59E0B', sub: '#FEF3C7', icon: '✈️' }
    case '숙소':
      return { main: '#EC4899', sub: '#FCE7F3', icon: '🏨' } // 라벤더: 포근함, 휴식

    default:
      return { main: '#E5E7EB', sub: '#F9FAFB', icon: '' } // 무채색 기본값
  }
}

const getCellBackgroundStyle = (
  hasOverlap: boolean,
  blocks: Schedule[] | undefined,
  hour: number,
) => {
  if (hasOverlap) {
    return { background: '#ffe6e6' }
  }

  if (Array.isArray(blocks) && blocks.length > 0) {
    const block = blocks[0]
    const startHour = parseInt(block.startTime.split(':')[0])
    const color =
      hour === startHour
        ? getTypeColor(block.type as ScheduleType).main
        : getTypeColor(block.type as ScheduleType).sub

    return { background: color }
  }

  return { background: undefined }
}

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

const BlockCSS = (hasOverlap: boolean) => css`
  position: relative;
  margin-bottom: 2px;
  color: #222;
  border-radius: 4px;
  z-index: 1;
  font-weight: 500;
  padding: 2px;
  background: transparent;
  opacity: ${hasOverlap ? 0.8 : 1};
  color: ${hasOverlap ? '#000000' : '#ffffff'};
`

const PlusIconCSS = css`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #ccc;
  font-size: 12px;
  opacity: 0.6;
`
