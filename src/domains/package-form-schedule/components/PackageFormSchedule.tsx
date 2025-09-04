import ScheduleSlot from '@/components/ScheduleSlot'
import { useQuery } from '@tanstack/react-query'
import LoadingFullPage from '@/components/LoadingFullPage'
import { Flex } from 'antd'
import { fethListSchedule } from '@/lib/schedule'
import PackageFormScheduleTable from '@/domains/package-form-schedule/components/PackageFormScheduleTable'

interface Props {
  totalDays: number
  packageId: string
}

const PackageFormSchedule = ({ totalDays, packageId }: Props) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  const schedules = data?.data || []

  if (isLoading) return <LoadingFullPage />
  if (isError) return <div>Error</div>

  return (
    <Flex vertical gap={24}>
      <ScheduleSlot totalDays={totalDays} schedules={schedules} isEditable />
      <PackageFormScheduleTable schedules={schedules} />
    </Flex>
  )
}

export default PackageFormSchedule
