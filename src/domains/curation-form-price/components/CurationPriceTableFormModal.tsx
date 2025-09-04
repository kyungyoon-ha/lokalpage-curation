import React from 'react'
import { Modal, Form, Input, InputNumber, message } from 'antd'
import { useQueryClient } from '@tanstack/react-query'
import { CurationPackage } from '@/types/curationPackage'
import {
  fetchCreateCurationPackage,
  fetchUpdateCurationPackage,
} from '@/lib/curationPackage'
import { useMutation } from '@tanstack/react-query'
import CurationPriceTableFormModalProduct from './CurationPriceTableFormModalProduct'

interface Props {
  visible: boolean
  onCancel: () => void
  curationPackage: CurationPackage | null
  isCreate?: boolean
  curationId: string
  packageId: string
}

export const defaultValuesCurationPackageForm = {
  curationId: '',
  packageId: '',
  title: '',
  description: '',
  productId: '',
  amount: 1,
  deposit: 0,
  balance: 0,
}

const CurationPriceTableFormModal = ({
  visible,
  onCancel,
  curationPackage,
  isCreate = false,
  curationId,
  packageId,
}: Props) => {
  const [form] = Form.useForm()
  const queryClient = useQueryClient()

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  const createMutation = useMutation({
    mutationFn: (
      data: Omit<CurationPackage, 'id' | 'createdAt' | 'updatedAt'>,
    ) => fetchCreateCurationPackage(data),
    onSuccess: () => {
      message.success('패키지가 성공적으로 생성되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['get-curation-package'] })
      queryClient.invalidateQueries({ queryKey: ['list-products'] })
      onCancel()
      form.resetFields()
    },
    onError: () => {
      message.error('패키지 생성에 실패했습니다.')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: CurationPackage) => fetchUpdateCurationPackage(data),
    onSuccess: () => {
      message.success('패키지가 성공적으로 수정되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['get-curation-package'] })
      queryClient.invalidateQueries({ queryKey: ['list-products'] })
      onCancel()
      form.resetFields()
    },
    onError: () => {
      message.error('패키지 수정에 실패했습니다.')
    },
  })

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formData = {
        ...values,
        curationId,
        packageId,
      }

      if (isCreate) {
        createMutation.mutate(formData)
      } else {
        updateMutation.mutate({
          ...formData,
          id: curationPackage?.id,
        })
      }
    })
  }

  // 모달이 열릴 때 폼 초기값 설정
  React.useEffect(() => {
    if (visible) {
      if (!curationPackage) {
        form.resetFields()
      } else {
        form.setFieldsValue({
          curationId: curationPackage.curationId,
          packageId: curationPackage.packageId,
          title: curationPackage.title,
          description: curationPackage.description,
          productId: curationPackage.productId,
          amount: Number(curationPackage.amount),
          deposit: Number(curationPackage.deposit),
          balance: Number(curationPackage.balance),
        })
      }
    }
  }, [visible, curationPackage, form, isCreate])

  return (
    <Modal
      title={isCreate ? '금액 추가' : '금액 수정'}
      open={visible}
      onCancel={handleCancel}
      width={600}
      onOk={handleSubmit}
      confirmLoading={createMutation.isPending || updateMutation.isPending}
      okText={isCreate ? '추가' : '수정'}
      cancelText="취소"
    >
      <CurationPriceTableFormModalProduct
        productId={Number(curationPackage?.productId)}
        form={form}
      />
      <Form
        form={form}
        layout="vertical"
        initialValues={defaultValuesCurationPackageForm}
      >
        <Form.Item name="curationId" label="큐레이션 ID" hidden={true}>
          <Input placeholder="큐레이션 ID를 입력하세요" />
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

        <Form.Item name="description" label="설명">
          <Input.TextArea
            placeholder="설명을 입력하세요"
            rows={3}
            showCount
            maxLength={500}
          />
        </Form.Item>

        <Form.Item name="productId" label="상품 ID" hidden={true}>
          <Input placeholder="상품 ID를 입력하세요" disabled />
        </Form.Item>

        <Form.Item
          name="amount"
          label="개수"
          rules={[{ required: true, message: '개수를 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="개수를 입력하세요"
            min={1}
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
            formatter={(value) =>
              `₩ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            }
            // parser={(value) => value!.replace(/\₩\s?|(,*)/g, '')}
          />
        </Form.Item>

        <Form.Item
          name="balance"
          label="잔금"
          rules={[{ required: true, message: '잔금을 입력해주세요' }]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="잔금을 입력하세요"
            min={0}
            formatter={(value) =>
              `₱ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            }
            // parser={(value) => value!.replace(/\₱\s?|(,*)/g, '')}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default CurationPriceTableFormModal
