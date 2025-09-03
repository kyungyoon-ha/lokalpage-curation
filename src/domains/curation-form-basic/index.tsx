import { css } from '@emotion/react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'

import { fetchGetCuration } from '@/lib/curation'
import { Card, DatePicker, Form, Input, Select, InputNumber, Flex } from 'antd'
import CurationFormPackage from '@/domains/curation-form-basic/components/CurationFormPackage'
import CurationFormBasicSubmitUpdate from '@/domains/curation-form-basic/components/CurationFormBasicSubmitUpdate'
import CurationFormBasicSubmitCreate from '@/domains/curation-form-basic/components/CurationFormBasicSubmitCreate'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'

const { Option } = Select

const CurationForm = () => {
  const router = useRouter()
  const id = router.query.id as string

  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-curation', id],
    queryFn: () => fetchGetCuration({ curationId: id }),
    enabled: !!id,
  })

  const [form] = Form.useForm()
  const [packageIds, setPackageIds] = useState<string[]>([])
  const curation = data?.data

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

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>

  return (
    <Flex css={WrapperCSS} vertical gap={32}>
      <Card>
        <Form form={form} layout="vertical" initialValues={{ peopleCount: 1 }}>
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
            {!!id ? (
              <CurationFormBasicSubmitUpdate
                form={form}
                packageIds={packageIds}
              />
            ) : (
              <CurationFormBasicSubmitCreate
                form={form}
                packageIds={packageIds}
              />
            )}
          </Form.Item>
        </Form>
      </Card>
    </Flex>
  )
}

export default CurationForm

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
