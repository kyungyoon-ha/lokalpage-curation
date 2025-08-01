import { useState } from 'react'
import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from '../utils/makeColumn'
import { Schedule } from '../../../types/schedule'
import PackageFormScheduleForm from './PackageFormScheduleForm'

const { Title } = Typography

interface Props {
  schedules: Schedule[]
}

const PackageFormScheduleTable = ({ schedules }: Props) => {
  const router = useRouter()
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isCreateMode, setIsCreateMode] = useState(false)

  const handleEditSchedule = (schedule: Schedule) => {
    setEditingSchedule(schedule)
    setIsCreateMode(false)
    setIsModalVisible(true)
  }

  const handleCreateSchedule = () => {
    setEditingSchedule(null)
    setIsCreateMode(true)
    setIsModalVisible(true)
  }

  const handleModalCancel = () => {
    setIsModalVisible(false)
    setEditingSchedule(null)
    setIsCreateMode(false)
  }

  const columns = makeColumn(router, handleEditSchedule)

  return (
    <>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <Title level={4} style={{ margin: 0 }}>
            ✅ 스케줄
          </Title>
          <Button type="primary" onClick={handleCreateSchedule}>
            스케줄 추가
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={schedules}
          rowKey="id"
          pagination={false}
          bordered
          size="small"
        />
      </Card>

      <PackageFormScheduleForm
        visible={isModalVisible}
        onCancel={handleModalCancel}
        schedule={editingSchedule}
        isCreate={isCreateMode}
      />
    </>
  )
}

export default PackageFormScheduleTable
