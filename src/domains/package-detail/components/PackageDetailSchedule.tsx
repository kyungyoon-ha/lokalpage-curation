import React from 'react'
import { Card, Typography, Alert } from 'antd'
import { Schedule } from '../../../types/schedule'
import PackageDetailScheduleTable from './PackageDetailScheduleTable'

const { Title } = Typography

interface Props {
  totalDays: number
  schedules: Schedule[]
}

const PackageDetailSchedule = ({ totalDays, schedules }: Props) => {
  if (!schedules || schedules.length === 0) {
    return (
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>일정표</Title>
        <Alert message="등록된 일정이 없습니다." type="info" showIcon />
      </Card>
    )
  }

  return (
    <Card bordered style={{ marginBottom: 24 }}>
      <Title level={4}>일정표</Title>
      <Alert
        message="실제 스케줄과 오차가 있을 수 있습니다. 정확한 일정은 하단을 참고해주세요."
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
      />

      <PackageDetailScheduleTable schedules={schedules} totalDays={totalDays} />

      {/* <PackageDetailScheduleSummary
        schedules={schedules}
        totalDays={totalDays}
      /> */}
    </Card>
  )
}

export default PackageDetailSchedule
