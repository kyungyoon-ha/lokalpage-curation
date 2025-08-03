import { useMutation } from '@tanstack/react-query'
import { Button, message } from 'antd'
import { fetchUpdateSchedule } from '@/lib/schedule'
import { UpdateScheduleRequest } from '@/pages/api/new/schedule/update-schedule'

interface Props {
  schedule: UpdateScheduleRequest | null
  onSuccess: () => void
}

const ScheduleSlotDetailFormModalUpdate = ({ schedule, onSuccess }: Props) => {
  const { mutate: createSchedule, isPending } = useMutation({
    mutationFn: () => fetchUpdateSchedule({ ...schedule }),
    onSuccess: onSuccess,
    onError: (error) => {
      message.error(`스케줄 생성 실패: ${error.message}`)
    },
  })

  return (
    <Button type="primary" onClick={() => createSchedule()} loading={isPending}>
      수정하기
    </Button>
  )
}

export default ScheduleSlotDetailFormModalUpdate
