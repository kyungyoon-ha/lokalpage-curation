import { useMutation } from '@tanstack/react-query'
import { Button, message } from 'antd'
import { fetchCreateSchedule } from '@/lib/schedule'
import { CreateScheduleRequest } from '@/pages/api/new/schedule/create-schedule'

interface Props {
  schedule: CreateScheduleRequest | null
  onSuccess: () => void
}

const ScheduleSlotDetailFormModalCreate = ({ schedule, onSuccess }: Props) => {
  const { mutate: createSchedule } = useMutation({
    mutationFn: () => fetchCreateSchedule({ ...schedule }),
    onSuccess: onSuccess,
    onError: (error) => {
      message.error(`스케줄 생성 실패: ${error.message}`)
    },
  })

  return (
    <Button type="primary" onClick={() => createSchedule()}>
      생성하기
    </Button>
  )
}

export default ScheduleSlotDetailFormModalCreate
