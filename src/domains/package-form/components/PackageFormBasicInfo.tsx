import React from 'react'
import { Form, Input, Select, Card, Typography, Tag } from 'antd'
import formatCategory, { mapCategory } from '@/utils/formatCategory'
import formatRegion, { mapRegion } from '@/utils/formatRegion'

const { Title } = Typography

const { Option } = Select

const PackageFormBasicInfo: React.FC = () => {
  return (
    <Card style={{ marginBottom: 24 }}>
      <Title level={4}>기본 정보</Title>
      <Form.Item
        name="title"
        label="패키지명"
        rules={[{ required: true, message: '패키지명을 입력하세요.' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="패키지 설명"
        rules={[{ required: true, message: '패키지명을 입력하세요.' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="categorys"
        label="카테고리"
        rules={[{ required: true, message: '카테고리를 입력하세요.' }]}
      >
        <Select
          mode="multiple"
          filterOption={(input, option) =>
            String(option?.label ?? '')
              .toLowerCase()
              .includes(input.toLowerCase())
          }
        >
          {Object.keys(mapCategory).map((category) => {
            const formatted = formatCategory(category as Category)
            return (
              <Option key={category} value={category} label={formatted.label}>
                <Tag color={formatted.color}>{formatted.label}</Tag>
              </Option>
            )
          })}
        </Select>
      </Form.Item>
      <Form.Item name="regions" label="지역">
        <Select
          mode="multiple"
          filterOption={(input, option) =>
            String(option?.label ?? '')
              .toLowerCase()
              .includes(input.toLowerCase())
          }
        >
          {Object.keys(mapRegion).map((region) => {
            const formatted = formatRegion(region as Region)
            return (
              <Option key={region} value={region} label={formatted.label}>
                <Tag color={formatted.color}>{formatted.label}</Tag>
              </Option>
            )
          })}
        </Select>
      </Form.Item>
      <Form.Item
        name="duration"
        label="기간"
        rules={[{ required: true, message: '기간을 선택하세요.' }]}
      >
        <Select placeholder="기간을 선택하세요">
          <Option value="1">1박</Option>
          <Option value="2">2박</Option>
          <Option value="3">3박</Option>
          <Option value="4">4박</Option>
          <Option value="5">5박</Option>
          <Option value="6">6박</Option>
          <Option value="7">7박</Option>
          <Option value="8">8박</Option>
        </Select>
      </Form.Item>
      <Form.Item
        name="thumbnailUrl"
        label="이미지 URL"
        rules={[{ required: true, message: '이미지 URL을 입력하세요.' }]}
      >
        <Input placeholder="https://..." />
      </Form.Item>
    </Card>
  )
}

export default PackageFormBasicInfo
