import React from 'react'
import { Modal, Form, Input, InputNumber, Select, message } from 'antd'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Coupon,
  UpdateCouponRequest,
  CreateCouponRequest,
} from '../../../types/coupon'

interface Props {
  visible: boolean
  onCancel: () => void
  coupon: Coupon | null
  isCreate?: boolean
}

const CouponEditModal = ({
  visible,
  onCancel,
  coupon,
  isCreate = false,
}: Props) => {
  const [form] = Form.useForm()
  const queryClient = useQueryClient()

  const createCouponMutation = useMutation({
    mutationFn: async (values: CreateCouponRequest) => {
      const response = await fetch('/api/coupons', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create coupon')
      }
      return data.data
    },
    onSuccess: () => {
      message.success('쿠폰이 성공적으로 생성되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      onCancel()
      form.resetFields()
    },
    onError: (error) => {
      message.error(`쿠폰 생성 실패: ${error.message}`)
    },
  })

  const updateCouponMutation = useMutation({
    mutationFn: async (values: UpdateCouponRequest) => {
      const response = await fetch(`/api/coupons/${coupon?.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update coupon')
      }
      return data.data
    },
    onSuccess: () => {
      message.success('쿠폰이 성공적으로 수정되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['coupons'] })
      onCancel()
      form.resetFields()
    },
    onError: (error) => {
      message.error(`쿠폰 수정 실패: ${error.message}`)
    },
  })

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      if (isCreate) {
        createCouponMutation.mutate(values as CreateCouponRequest)
      } else {
        updateCouponMutation.mutate(values as UpdateCouponRequest)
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
      } else if (coupon) {
        form.setFieldsValue({
          title: coupon.title,
          description: coupon.description,
          balance: coupon.balance,
          deposit: coupon.deposit,
          category: coupon.category,
        })
      }
    }
  }, [visible, coupon, form, isCreate])

  return (
    <Modal
      title={isCreate ? '쿠폰 생성' : '쿠폰 수정'}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={
        createCouponMutation.isPending || updateCouponMutation.isPending
      }
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          title: '',
          description: '',
          discount: 0,
          category: 'CACAOTREE_COUPON' as const,
        }}
      >
        <Form.Item
          name="title"
          label="쿠폰명"
          rules={[{ required: true, message: '쿠폰명을 입력해주세요' }]}
        >
          <Input placeholder="쿠폰명을 입력하세요" />
        </Form.Item>

        <Form.Item
          name="description"
          label="설명"
          rules={[{ required: true, message: '설명을 입력해주세요' }]}
        >
          <Input.TextArea
            rows={3}
            placeholder="쿠폰에 대한 설명을 입력하세요"
          />
        </Form.Item>

        <Form.Item
          name="balance"
          label="잔액"
          rules={[{ required: true, message: '잔액을 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="잔액을 입력하세요"
            min={0}
            addonBefore="₩"
          />
        </Form.Item>

        <Form.Item
          name="deposit"
          label="예약금"
          rules={[{ required: true, message: '예약금을 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="예약금을 입력하세요"
            min={0}
            addonBefore="₩"
          />
        </Form.Item>

        <Form.Item
          name="category"
          label="카테고리"
          rules={[{ required: true, message: '카테고리를 선택해주세요' }]}
        >
          <Select placeholder="카테고리를 선택하세요">
            <Select.Option value="CACAOTREE_COUPON">카카오트리</Select.Option>
            <Select.Option value="CAR_COUPON">차량</Select.Option>
            <Select.Option value="B2B_COUPON">B2B</Select.Option>
            <Select.Option value="VIP_COUPON">VIP</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default CouponEditModal
