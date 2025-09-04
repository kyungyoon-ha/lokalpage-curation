import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from '../../package-form-basic/utils/makeColumn'
import { Schedule } from '../../../types/schedule'
import ScheduleSlotDetailFormModal from '../../../components/ScheduleSlot/ScheduleSlotDetailFormModal'
import useScheduleModal from '@/components/ScheduleSlot/useScheduleModal'

const { Title } = Typography

interface Props {
  schedules: Schedule[]
}

const PackageFormScheduleTable = ({ schedules }: Props) => {
  const router = useRouter()
  const {
    editingSchedule,
    isModalVisible,
    isCreateMode,
    onEditSchedule,
    onCreateSchedule,
    onModalCancel,
  } = useScheduleModal()

  const columns = makeColumn(router, onEditSchedule)

  return (
    <>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          width: '100%',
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
          <Button type="primary" onClick={() => onCreateSchedule()}>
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

      <ScheduleSlotDetailFormModal
        visible={isModalVisible}
        onCancel={onModalCancel}
        schedule={editingSchedule}
        isCreate={isCreateMode}
      />
    </>
  )
}

export default PackageFormScheduleTable
