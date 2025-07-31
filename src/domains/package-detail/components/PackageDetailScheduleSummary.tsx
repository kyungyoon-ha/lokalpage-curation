import { Schedule } from '../../../types/schedule'
import { Card, Typography, Spin } from 'antd'
import PackageDetailScheduleSummaryCard from './PackageDetailScheduleSummaryCard'
import useListProducts from '@/hooks/useListProducts'

const { Title } = Typography

interface Props {
  schedules: Schedule[]
  totalDays: number
}

const PackageDetailScheduleSummary = ({ schedules, totalDays }: Props) => {
  const productIds = schedules.map((s) => Number(s.productId))

  const {
    listProductsQuery: { data, isLoading },
    listProductsMap,
  } = useListProducts({ productIds })

  if (productIds.length === 0) return null
  if (isLoading) return <Spin size="large" />
  if (!data) return <div>상품 정보를 불러올 수 없습니다.</div>

  const days = Array.from({ length: totalDays }, (_, i) => ({ day: i + 1 }))
  const dayNumbers = days.map((d) => d.day)

  return (
    <Card
      bordered
      style={{
        marginBottom: 24,
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      <Title level={4} style={{ marginBottom: 24, color: '#1a1a1a' }}>
        일정 요약
      </Title>
      <div style={{ marginTop: 24 }}>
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
                  product={listProductsMap[schedule.productId]}
                />
              ))}
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export default PackageDetailScheduleSummary
