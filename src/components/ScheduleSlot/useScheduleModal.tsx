import { useState } from 'react'
import { Schedule } from '@/types/schedule'

const useScheduleModal = () => {
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isCreateMode, setIsCreateMode] = useState(false)

  const onEditSchedule = (schedule: Schedule) => {
    setEditingSchedule(schedule)
    setIsCreateMode(false)
    setIsModalVisible(true)
  }

  const onCreateSchedule = (schedule?: Schedule | null) => {
    setEditingSchedule(schedule ?? null)
    setIsCreateMode(true)
    setIsModalVisible(true)
  }

  const onModalCancel = () => {
    setIsModalVisible(false)
    setEditingSchedule(null)
    setIsCreateMode(false)
  }

  return {
    editingSchedule,
    isModalVisible,
    isCreateMode,
    onEditSchedule,
    onCreateSchedule,
    onModalCancel,
  }
}

export default useScheduleModal
