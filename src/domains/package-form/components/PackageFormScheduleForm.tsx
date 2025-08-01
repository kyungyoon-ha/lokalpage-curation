import React from 'react'
import {
  Modal,
  Form,
  Input,
  InputNumber,
  message,
  TimePicker,
  Radio,
} from 'antd'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Schedule,
  UpdateScheduleRequest,
  CreateScheduleRequest,
} from '../../../types/schedule'

interface Props {
  visible: boolean
  onCancel: () => void
  schedule: Schedule | null
  isCreate?: boolean
}

const PackageFormScheduleForm = ({
  visible,
  onCancel,
  schedule,
  isCreate = false,
}: Props) => {
  const [form] = Form.useForm()
  const queryClient = useQueryClient()

  const createScheduleMutation = useMutation({
    mutationFn: async (values: CreateScheduleRequest) => {
      const response = await fetch('/api/schedules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create schedule')
      }
      return data.data
    },
    onSuccess: () => {
      message.success('스케줄이 성공적으로 생성되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['schedules'] })
      onCancel()
      form.resetFields()
    },
    onError: (error) => {
      message.error(`스케줄 생성 실패: ${error.message}`)
    },
  })

  const updateScheduleMutation = useMutation({
    mutationFn: async (values: UpdateScheduleRequest) => {
      const response = await fetch(`/api/schedules/${schedule?.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update schedule')
      }
      return data.data
    },
    onSuccess: () => {
      message.success('스케줄이 성공적으로 수정되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['schedules'] })
      onCancel()
      form.resetFields()
    },
    onError: (error) => {
      message.error(`스케줄 수정 실패: ${error.message}`)
    },
  })

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      if (isCreate) {
        createScheduleMutation.mutate(values as CreateScheduleRequest)
      } else {
        updateScheduleMutation.mutate(values as UpdateScheduleRequest)
      }
    } catch (error) {
      console.error('Form validation failed:', error)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  // 모달이 열릴 때 폼 초기값 설정
  React.useEffect(() => {
    if (visible) {
      if (isCreate) {
        form.resetFields()
      } else if (schedule) {
        form.setFieldsValue({
          productId: schedule.productId,
          title: schedule.title,
          day: schedule.day,
          startTime: schedule.startTime,
          duration: schedule.duration,
          type: schedule.type,
          description: schedule.description,
        })
      }
    }
  }, [visible, schedule, form, isCreate])

  return (
    <Modal
      title={isCreate ? '스케줄 생성' : '스케줄 수정'}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={
        createScheduleMutation.isPending || updateScheduleMutation.isPending
      }
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          packageId: '',
          title: '',
          day: 1,
          startTime: '',
          duration: 1,
          type: '투어',
          description: '',
          amount: 0,
          deposit: 0,
          balance: 0,
        }}
      >
        <Form.Item
          name="type"
          label="타입"
          rules={[{ required: true, message: '타입을 입력해주세요' }]}
        >
          <Radio.Group>
            <Radio.Button value="투어">🏋️‍♂️ 투어</Radio.Button>
            <Radio.Button value="마사지">💆 마사지</Radio.Button>
            <Radio.Button value="차량">🚗 차량</Radio.Button>
            <Radio.Button value="식사">🍽️ 식사</Radio.Button>
            <Radio.Button value="쇼핑">🛍️ 쇼핑</Radio.Button>
            <Radio.Button value="비행">✈️ 비행</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          name="day"
          label="일차"
          rules={[{ required: true, message: '일차를 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="일차를 입력하세요"
            min={1}
          />
        </Form.Item>

        <Form.Item name="packageId" label="패키지 ID" hidden={isCreate}>
          <Input placeholder="패키지 ID를 입력하세요" />
        </Form.Item>

        <Form.Item
          name="title"
          label="제목"
          rules={[{ required: true, message: '제목을 입력해주세요' }]}
        >
          <Input placeholder="제목을 입력하세요" />
        </Form.Item>

        <Form.Item
          name="startTime"
          label="시작 시간"
          rules={[{ required: true, message: '시작 시간을 입력해주세요' }]}
        >
          <TimePicker placeholder="예: 09:00" format="HH:mm" />
        </Form.Item>

        <Form.Item
          name="duration"
          label="소요 시간 (시간)"
          rules={[{ required: true, message: '소요 시간을 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="소요 시간을 입력하세요"
            min={1}
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="설명"
          rules={[{ required: true, message: '설명을 입력해주세요' }]}
        >
          <Input.TextArea rows={3} placeholder="설명을 입력하세요" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default PackageFormScheduleForm
