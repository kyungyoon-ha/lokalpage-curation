import React from "react";
import { Card, Form, Input, Select } from "antd";

const { Option } = Select;

const PackagePayCouponAppealForm: React.FC = () => (
  <>
    <Card bordered style={{ marginBottom: 24 }}>
      <h4>견적 및 결제 안내</h4>
      <Form.Item
        name="payType"
        label="결제방식"
        rules={[{ required: true, message: "결제방식을 입력하세요." }]}
      >
        <Select>
          <Option value="현장지불">현장지불</Option>
          <Option value="전액지불">전액지불</Option>
        </Select>
      </Form.Item>
    </Card>
    <Card bordered style={{ marginBottom: 24 }}>
      <h4>쿠폰/무료 서비스</h4>
      <Form.Item name="coupon" label="쿠폰">
        <Input placeholder="예: 10% 할인 쿠폰 적용됨, 픽드랍 무료 1회" />
      </Form.Item>
    </Card>
    <Card bordered style={{ marginBottom: 24 }}>
      <h4>어필/특별 혜택</h4>
      <Form.Item name="appeal" label="어필">
        <Input placeholder="예: 무료 마사지 1회 추가, 일반 예약보다 10% 저렴" />
      </Form.Item>
    </Card>
  </>
);

export default PackagePayCouponAppealForm;
