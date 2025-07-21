import { css } from '@emotion/react'
import {
  Form,
  Input,
  DatePicker,
  Select,
  InputNumber,
  Button,
  Typography,
  message,
} from 'antd'
import { useEffect, useState } from 'react'
import CurationFormPackage from './components/CurationFormPackage'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useQueryClient } from '@tanstack/react-query'

const { Title } = Typography
const { Option } = Select

const CurationForm = () => {
  const [form] = Form.useForm()
  const queryClient = useQueryClient()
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

  const { mutate: updateCuration, isPending: isUpdating } = useMutation({
    mutationFn: (data: CreateCurationRequest) => {
      console.log(data)
      return fetch(`http://localhost:3000/api/curations/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      })
    },
    onSuccess: () => {
      message.success('큐레이션 수정 완료')
      queryClient.invalidateQueries({ queryKey: ['curations'] })
      router.push('/curation')
    },
  })
  const { mutate: createCuration, isPending: isCreating } = useMutation({
    mutationFn: (data: CreateCurationRequest) => {
      return fetch('http://localhost:3000/api/curations', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },
    onSuccess: () => {
      message.success('큐레이션 생성 완료')
      queryClient.invalidateQueries({ queryKey: ['curations'] })
      router.push('/curation')
    },
  })

  const handleCreateCuration = () => {
    if (packageIds.length === 0) return message.error('패키지를 선택하세요.')

    if (id) {
      updateCuration({
        id,
        ...form.getFieldsValue(),
      })
      return
    }

    createCuration({
      customerName: form.getFieldValue('customerName'),
      amountAdult: form.getFieldValue('amountAdult'),
      amountKid: form.getFieldValue('amountKid'),
      startDate: form.getFieldValue('startDate'),
      duration: form.getFieldValue('duration'),
      packageIds,
    })
  }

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
        onFinish={handleCreateCuration}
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
          <Button
            type="primary"
            htmlType="submit"
            block
            disabled={packageIds.length === 0}
            loading={isUpdating || isCreating}
            style={{ height: 48, fontSize: 18, fontWeight: 600 }}
          >
            {id ? '수정하기' : '생성하기'}
          </Button>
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
