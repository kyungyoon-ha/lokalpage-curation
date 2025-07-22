import { css } from '@emotion/react'
import { Form, Input, DatePicker, Select, InputNumber, Typography } from 'antd'
import { useEffect, useState } from 'react'
import CurationFormPackage from './components/CurationFormPackage'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import CurationFormSubmitCreate from './components/CurationFormSubmitCreate'
import CurationFormSubmitUpdate from './components/CurationFormSubmitUpdate'

const { Title } = Typography
const { Option } = Select

const CurationForm = () => {
  const [form] = Form.useForm()

  const router = useRouter()
  const { id } = router.query

  const [packageIds, setPackageIds] = useState<string[]>([])

  const { data, isLoading } = useQuery({
    queryKey: ['curation', id],
    queryFn: () =>
      fetch(`http://localhost:3000/api/curations/${id}`).then((res) =>
        res.json(),
      ),
    enabled: !!id,
  })

  useEffect(() => {
    const curation = data?.data
    if (curation) {
      // 날짜 필드를 dayjs 객체로 변환
      const formData = {
        ...curation,
        startDate: curation.startDate ? dayjs(curation.startDate) : undefined,
      }
      form.setFieldsValue(formData)
      setPackageIds(curation.packageIds || [])
    }
  }, [data, form])

  if (isLoading) return <div>Loading...</div>

  return (
    <div css={WrapperCSS}>
      <Title level={2} style={{ marginBottom: 24 }}>
        {id ? '큐레이션 수정' : '큐레이션 만들기'}
      </Title>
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
          {id ? (
            <CurationFormSubmitUpdate form={form} packageIds={packageIds} />
          ) : (
            <CurationFormSubmitCreate form={form} packageIds={packageIds} />
          )}
        </Form.Item>
      </Form>
    </div>
  )
}

export default CurationForm

const WrapperCSS = css`
  max-width: 800px;
  margin: 32px auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 32px;
`
