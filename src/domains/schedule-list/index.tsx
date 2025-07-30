import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from './utils/makeColumn'
import { useQuery } from '@tanstack/react-query'
import { css } from '@emotion/react'
import { Schedule } from '../../types/schedule'
import ScheduleEditModal from './components/ScheduleEditModal'

const { Title } = Typography

const ScheduleList = () => {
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

  const { data: schedules, isLoading } = useQuery({
    queryKey: ['schedules'],
    queryFn: async (): Promise<Schedule[]> => {
      const response = await fetch('http://localhost:3000/api/schedules')
      const data = await response.json()
      return data.data
    },
  })

  return (
    <div css={WrapperCSS}>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          padding: 32,
        }}
      >
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            스케줄
          </Title>
          <Button type="primary" onClick={handleCreateSchedule}>
            스케줄 만들기
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={schedules}
          rowKey="id"
          pagination={false}
          bordered
          loading={isLoading}
          size="small"
        />
      </Card>

      <ScheduleEditModal
        visible={isModalVisible}
        onCancel={handleModalCancel}
        schedule={editingSchedule}
        isCreate={isCreateMode}
      />
    </div>
  )
}

export default ScheduleList

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
