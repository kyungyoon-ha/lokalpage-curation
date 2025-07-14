import React from "react";
import { Form, Input, Select, Card, Typography } from "antd";

const { Title } = Typography;

const { Option } = Select;

const PackageBasicInfoForm: React.FC = () => (
  <Card style={{ marginBottom: 24 }}>
    <Title level={4}>기본 정보</Title>
    <Form.Item
      name="name"
      label="패키지명"
      rules={[{ required: true, message: "패키지명을 입력하세요." }]}
    >
      <Input />
    </Form.Item>
    <Form.Item
      name="category"
      label="카테고리"
      rules={[{ required: true, message: "카테고리를 입력하세요." }]}
    >
      <Select>
        <Option value="마사지">마사지</Option>
        <Option value="가족">가족</Option>
        <Option value="투어">투어</Option>
        <Option value="SNS">SNS</Option>
        <Option value="기타">기타</Option>
      </Select>
    </Form.Item>
    <Form.Item
      name="duration"
      label="기간"
      rules={[{ required: true, message: "기간을 선택하세요." }]}
    >
      <Select placeholder="기간을 선택하세요">
        <Option value="3박 4일">3박 4일</Option>
        <Option value="3박 5일">3박 5일</Option>
        <Option value="4박 5일">4박 5일</Option>
        <Option value="4박 6일">4박 6일</Option>
        <Option value="5박 6일">5박 6일</Option>
        <Option value="5박 7일">5박 7일</Option>
        <Option value="6박 7일">6박 7일</Option>
        <Option value="기타">기타</Option>
      </Select>
    </Form.Item>
    <Form.Item
      name="img"
      label="이미지 URL"
      rules={[{ required: true, message: "이미지 URL을 입력하세요." }]}
    >
      <Input placeholder="https://..." />
    </Form.Item>
  </Card>
);

export default PackageBasicInfoForm;
