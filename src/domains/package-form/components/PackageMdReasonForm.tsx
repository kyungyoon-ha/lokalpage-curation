import React from "react";
import { Form, Input, Card, Typography } from "antd";

const { Title } = Typography;

const PackageMdReasonForm: React.FC = () => (
  <Card style={{ marginBottom: 24 }}>
    <Title level={4}>추천 포인트</Title>
    <Form.Item
      name="mdReason"
      label="추천 포인트 (설명/MD 추천 이유 통합)"
      rules={[{ required: true, message: "추천 포인트를 입력하세요." }]}
    >
      <Input.TextArea rows={2} />
    </Form.Item>
  </Card>
);

export default PackageMdReasonForm;
