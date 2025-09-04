import { useMutation } from '@tanstack/react-query'
import { Button, message } from 'antd'
import { fetchCreateSchedule } from '@/lib/schedule'
import { CreateScheduleRequest } from '@/pages/api/schedule/create-schedule'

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

  const handleClick = () => {
    if (!schedule?.title) return message.error('제목을 입력해주세요')
    if (!schedule?.day) return message.error('일차를 입력해주세요')
    if (!schedule?.startTime) return message.error('시작 시간을 입력해주세요')
    if (!schedule?.duration) return message.error('소요 시간을 입력해주세요')

    createSchedule()
  }

  return (
    <Button type="primary" onClick={handleClick}>
      생성하기
    </Button>
  )
}

export default ScheduleSlotDetailFormModalCreate
