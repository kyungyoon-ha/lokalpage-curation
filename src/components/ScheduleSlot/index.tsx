import React from 'react'
import { Card, Typography, Alert } from 'antd'
import { Schedule } from '../../types/schedule'
import { css } from '@emotion/react'
import ScheduleSlotDetail from './ScheduleSlotDetail'

const { Title } = Typography

interface Props {
  isEditable?: boolean
  totalDays: number
  schedules: Schedule[]
}

const ScheduleSlot = ({ totalDays, schedules, isEditable = false }: Props) => {
  if (!isEditable && (!schedules || schedules.length === 0)) {
    return (
      <Card bordered style={{ marginBottom: 24, width: '100%' }}>
        <Title level={4}>✅ 일정표</Title>
        <Alert message="등록된 일정이 없습니다." type="info" showIcon />
      </Card>
    )
  }

  return (
    <Card bordered css={WrapperCSS} id="schedule">
      <Title level={4}>✅ 일정표</Title>
      <Alert
        message="실제 스케줄과 오차가 있을 수 있습니다. 정확한 일정은 하단을 참고해주세요."
        type="info"
        showIcon
        style={{ marginBottom: 16, minWidth: '800px' }}
      />

      <ScheduleSlotDetail
        schedules={schedules}
        totalDays={totalDays}
        isEditable={isEditable}
      />
    </Card>
  )
}

export default ScheduleSlot

const WrapperCSS = css`
  width: 100%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow-x: auto;
`
