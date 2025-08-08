import { Form, Input, DatePicker, Select, InputNumber, Card } from 'antd'
import CurationFormPackage from './CurationFormPackage'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import CurationFormSubmitUpdate from '@/domains/curation-form/components/CurationFormSubmitUpdate'
import CurationFormSubmitCreate from '@/domains/curation-form/components/CurationFormSubmitCreate'

const { Option } = Select

interface Props {
  curation: Curation
  isEdit: boolean
}

const CurationFormBasic = ({ curation, isEdit }: Props) => {
  const [form] = Form.useForm()

  const [packageIds, setPackageIds] = useState<string[]>([])

  useEffect(() => {
    if (curation) {
      // 날짜 필드를 dayjs 객체로 변환
      const formData = {
        ...curation,
        startDate: curation.startDate ? dayjs(curation.startDate) : undefined,
      }
      form.setFieldsValue(formData)
      setPackageIds(curation.packageIds || [])
    }
  }, [curation, form])

  return (
    <Card>
      <Form
        form={form}
        layout="vertical"
        // onFinish={handleCreateCuration}
        initialValues={{ peopleCount: 1 }}
      >
        <Form.Item
          label="고객 성함"
          name="customerName"
          rules={[{ required: true, message: '고객 성함을 입력하세요.' }]}
        >
          <Input placeholder="고객 성함을 입력하세요" />
        </Form.Item>

        <Form.Item
          label="여행 시작 일자"
          name="startDate"
          rules={[{ required: true, message: '여행 시작일을 선택하세요.' }]}
        >
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
        </Form.Item>
        <Form.Item
          label="여행 기간"
          name="duration"
          rules={[{ required: true, message: '여행 기간을 선택하세요.' }]}
        >
          <Select
            placeholder="여행 기간을 선택하세요"
            style={{ width: '100%' }}
            allowClear
          >
            <Option value="2">2일</Option>
            <Option value="3">3일</Option>
            <Option value="4">4일</Option>
            <Option value="5">5일</Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="성인 인원 수"
          name="amountAdult"
          rules={[{ required: true, message: '성인 인원 수를 입력하세요.' }]}
        >
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="아동 인원 수"
          name="amountKid"
          rules={[{ required: true, message: '아동 인원 수를 입력하세요.' }]}
        >
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item>
          <CurationFormPackage
            packageIds={packageIds}
            setPackageIds={setPackageIds}
          />
        </Form.Item>
        <Form.Item>
          {isEdit ? (
            <CurationFormSubmitUpdate form={form} packageIds={packageIds} />
          ) : (
            <CurationFormSubmitCreate form={form} packageIds={packageIds} />
          )}
        </Form.Item>
      </Form>
    </Card>
  )
}

export default CurationFormBasic
