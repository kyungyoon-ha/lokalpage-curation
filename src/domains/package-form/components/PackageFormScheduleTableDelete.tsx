import { fetchDeleteSchedule } from '@/lib/schedule'
import { useMutation } from '@tanstack/react-query'
import { message, Popconfirm } from 'antd'
import { Button } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import { useState } from 'react'

interface Props {
  scheduleId: string
}

const PackageFormScheduleTableDelete = ({ scheduleId }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const { mutate } = useMutation({
    mutationFn: (scheduleId: string) => fetchDeleteSchedule({ id: scheduleId }),
    onSuccess: () => {
      message.success('스케줄이 삭제되었습니다.')
    },
    onError: () => {
      message.error('스케줄 삭제에 실패했습니다.')
    },
  })

  const handleDelete = () => {
    mutate(scheduleId)
    setIsOpen(false)
  }

  return (
    <Popconfirm
      title="정말 삭제하시겠습니까?"
      onConfirm={handleDelete}
      open={isOpen}
      onCancel={() => setIsOpen(false)}
    >
      <Button
        size="small"
        danger
        icon={<DeleteOutlined />}
        onClick={() => setIsOpen(true)}
      >
        삭제
      </Button>
    </Popconfirm>
  )
}

export default PackageFormScheduleTableDelete
