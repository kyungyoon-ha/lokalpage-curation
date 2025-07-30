import { Schedule } from '../../../types/schedule'
import { Typography } from 'antd'
import PackageDetailScheduleSummaryCard from './PackageDetailScheduleSummaryCard'

const { Title } = Typography

interface Props {
  schedules: Schedule[]
  totalDays: number
}

const PackageDetailScheduleSummary = ({ schedules, totalDays }: Props) => {
  const days = Array.from({ length: totalDays }, (_, i) => ({ day: i + 1 }))
  const dayNumbers = days.map((d) => d.day)

  return (
    <div style={{ marginTop: 24 }}>
      <Title level={5}>일정 상세</Title>
      {dayNumbers.map((day) => {
        const daySchedules = schedules.filter((s) => s.day === day)
        if (daySchedules.length === 0) return null

        const sortedSchedules = daySchedules.sort(
          (a, b) =>
            parseInt(a.startTime.split(':')[0]) -
            parseInt(b.startTime.split(':')[0]),
        )

        return (
          <div key={day} style={{ marginBottom: 16 }}>
            <h4>DAY {day}</h4>
            {sortedSchedules.map((schedule) => (
              <PackageDetailScheduleSummaryCard
                key={schedule.id}
                schedule={schedule}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}

export default PackageDetailScheduleSummary
