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
import { useQueryClient } from '@tanstack/react-query'
import { Schedule } from '@/types/schedule'
import { useRouter } from 'next/router'
import dayjs from 'dayjs'
import ScheduleSlotDetailFormModalCreate from './ScheduleSlotDetailFormModalCreate'
import ScheduleSlotDetailFormModalUpdate from './ScheduleSlotDetailFormModalUpdate'
import ScheduleSlotDetailFormModalProduct from './ScheduleSlotDetailFormModalProduct'

interface Props {
  visible: boolean
  onCancel: () => void
  schedule: Schedule | null
  isCreate?: boolean
}

export const defaultValuesScheduleForm: Schedule = {
  id: '',
  productId: '',
  packageId: '',
  title: '',
  day: 1,
  startTime: '',
  duration: 1,
  type: '투어',
  description: '',
}

const ScheduleSlotDetailFormModal = ({
  visible,
  onCancel,
  schedule,
  isCreate = false,
}: Props) => {
  const [form] = Form.useForm()
  const router = useRouter()
  const queryClient = useQueryClient()

  const packageId = router.query.packageId as string

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  const onSuccess = () => {
    message.success('스케줄이 성공적으로 생성되었습니다.')
    queryClient.invalidateQueries({ queryKey: ['list-schedule'] })
    onCancel()
    form.resetFields()
  }

  // 폼 값들을 실시간으로 감시
  const formValues = Form.useWatch([], form)

  // 현재 폼 데이터 계산
  const formData = React.useMemo(() => {
    if (!formValues) return { packageId }

    return {
      ...formValues,
      packageId,
      startTime:
        formValues.startTime && dayjs(formValues.startTime).isValid()
          ? dayjs(formValues.startTime).format('HH:mm')
          : '',
    }
  }, [formValues, packageId])

  // 모달이 열릴 때 폼 초기값 설정
  React.useEffect(() => {
    if (visible) {
      if (!schedule) {
        form.resetFields()
      } else {
        form.setFieldsValue({
          productId: schedule.productId,
          packageId: schedule.packageId,
          title: schedule.title,
          day: schedule.day,
          startTime: schedule?.startTime
            ? (() => {
                const dayjsTime = dayjs(schedule.startTime, 'HH:mm')
                return dayjsTime.isValid() ? dayjsTime : ''
              })()
            : '',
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
      onCancel={handleCancel}
      width={800}
      footer={
        isCreate ? (
          <ScheduleSlotDetailFormModalCreate
            schedule={formData}
            onSuccess={onSuccess}
          />
        ) : (
          <ScheduleSlotDetailFormModalUpdate
            schedule={{ ...formData, id: schedule?.id }}
            onSuccess={onSuccess}
          />
        )
      }
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={defaultValuesScheduleForm}
      >
        <Form.Item label="투어 고르기(선택)">
          <ScheduleSlotDetailFormModalProduct
            onProductSelect={(productData) => {
              form.setFieldsValue({
                productId: productData.productId,
                title: productData.title,
                description: productData.description,
                startTime: dayjs(productData.startTime, 'HH:mm'),
                duration: productData.duration,
                type: productData.type,
              })
            }}
          />
        </Form.Item>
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
            <Radio.Button value="숙소">🏨 숙소</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item name="productId" label="productId" hidden>
          <InputNumber style={{ width: '100%' }} />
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

        <Form.Item name="packageId" label="패키지 ID" hidden={true}>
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

export default ScheduleSlotDetailFormModal
