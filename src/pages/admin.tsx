import React, { useState } from "react";
import {
  Card,
  Typography,
  Form,
  Input,
  DatePicker,
  InputNumber,
  Select,
  Checkbox,
  Button,
  List,
  message,
  Space,
} from "antd";
import { sampleCurations } from "./curation/[id]";

type Package = (typeof sampleCurations)[number]["packages"][number];

const { Title } = Typography;
const { Option } = Select;

// samplePackages 대신 sampleCurations에서 패키지 목록 추출
const allPackages: Package[] = sampleCurations.flatMap((c) => c.packages);

const AdminPage: React.FC = () => {
  const [form] = Form.useForm();
  const [concept, setConcept] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  const days = Form.useWatch("days", form) || "";

  const filteredPackages = allPackages.filter((pkg) => {
    return (
      (concept === "" ||
        pkg.mdReason?.includes(concept) ||
        pkg.title?.includes(concept)) &&
      (days === "" || pkg.days?.length === Number(days)) &&
      (search === "" || pkg.title.includes(search))
    );
  });

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleCreateCuration = () => {
    if (selected.length === 0) {
      message.warning("패키지를 1개 이상 선택하세요.");
      return;
    }
    // 실제 저장 로직 필요
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
    form.resetFields();
    setSelected([]);
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "32px auto",
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        padding: 32,
      }}
    >
      <Title level={2} style={{ marginBottom: 24 }}>
        고객용 큐레이션 만들기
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
          rules={[{ required: true, message: "고객 성함을 입력하세요." }]}
        >
          <Input placeholder="고객 성함을 입력하세요" />
        </Form.Item>
        <Form.Item
          label="여행 시작 일자"
          name="startDate"
          rules={[{ required: true, message: "여행 시작일을 선택하세요." }]}
        >
          <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
        </Form.Item>
        <Form.Item
          label="여행 기간"
          name="days"
          rules={[{ required: true, message: "여행 기간을 선택하세요." }]}
        >
          <Select
            placeholder="여행 기간을 선택하세요"
            style={{ width: "100%" }}
            allowClear
          >
            <Option value="2">2일</Option>
            <Option value="3">3일</Option>
            <Option value="4">4일</Option>
          </Select>
        </Form.Item>
        <Form.Item
          label="인원 수"
          name="peopleCount"
          rules={[{ required: true, message: "인원 수를 입력하세요." }]}
        >
          <InputNumber min={1} style={{ width: "100%" }} />
        </Form.Item>
        <Card bordered style={{ margin: "32px 0 16px 0" }}>
          <Title level={4} style={{ marginBottom: 16 }}>
            패키지 선택
          </Title>
          <Space style={{ marginBottom: 16, width: "100%" }}>
            <Select
              value={concept}
              onChange={setConcept}
              style={{ minWidth: 120 }}
              placeholder="컨셉 전체"
              allowClear
            >
              <Option value="힐링">힐링</Option>
              <Option value="가족">가족</Option>
              <Option value="여성">여성</Option>
              <Option value="SNS">SNS</Option>
            </Select>
            <Input
              placeholder="제목 검색"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ minWidth: 120 }}
            />
          </Space>
          <List
            bordered
            dataSource={filteredPackages}
            renderItem={(pkg: Package) => (
              <List.Item>
                <Checkbox
                  checked={selected.includes(pkg.id)}
                  onChange={() => handleSelect(pkg.id)}
                >
                  <b>{pkg.title}</b>{" "}
                  <span style={{ color: "#888", marginLeft: 8 }}>
                    ({pkg.mdReason || pkg.title} / {pkg.days.length}일)
                  </span>
                </Checkbox>
              </List.Item>
            )}
          />
        </Card>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            disabled={selected.length === 0}
            style={{ height: 48, fontSize: 18, fontWeight: 600 }}
          >
            큐레이션 만들기
          </Button>
        </Form.Item>
        {showSaved && (
          <div
            style={{
              color: "#1976d2",
              marginTop: 12,
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            큐레이션이 저장되었습니다!
          </div>
        )}
      </Form>
    </div>
  );
};

export default AdminPage;
