import React from "react";
import { useRouter } from "next/router";
import {
  Card,
  Typography,
  Row,
  Col,
  Tag,
  Button,
  Descriptions,
  List,
  Alert,
  Space,
} from "antd";
import Image from "next/image";
// import { ArrowLeftOutlined } from "@ant-design/icons";
// import { initialPackages } from "../package";
// Package 타입을 직접 정의 (initialPackages와 동일하게)
type ScheduleBlock = {
  id: number;
  type: string;
  name: string;
  day: number;
  start: number;
  end: number;
  fixed?: boolean;
  reasonText?: string;
};
type Package = {
  id: number;
  name: string;
  category: string;
  duration: string;
  price: number;
  img: string;
  desc: string;
  includes?: { [day: number]: string[] };
  excludes?: { [day: number]: string[] };
  mdReason?: string;
  estimate?: string;
  payType?: string;
  coupon?: string;
  appeal?: string;
  reviews?: { user: string; content: string }[];
  schedule: ScheduleBlock[];
};

const { Title, Paragraph } = Typography;

const days = [
  { day: 1, date: "2024-07-01" },
  { day: 2, date: "2024-07-02" },
  { day: 3, date: "2024-07-03" },
];
const dayNumbers = days.map((d) => d.day);

const renderScheduleGrid = (
  schedule: ScheduleBlock[],
  days: { day: number; date: string }[],
  dayNumbers: number[]
) => {
  // 0~24시, DAY별 열, 블록(placeholder)
  return (
    <div style={{ overflowX: "auto", margin: "16px 0" }}>
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #eee",
          fontWeight: 500,
        }}
      >
        <div style={{ width: 60, textAlign: "center", background: "#fafafa" }}>
          시간
        </div>
        {days.map(({ day, date }) => (
          <div
            key={day}
            style={{ flex: 1, textAlign: "center", background: "#fafafa" }}
          >
            DAY{day}
            <div style={{ fontSize: 11, color: "#888" }}>{date}</div>
          </div>
        ))}
      </div>
      {[...Array(25).keys()].map((hour) => (
        <div
          key={hour}
          style={{
            display: "flex",
            borderBottom: "1px solid #f5f5f5",
            minHeight: 28,
          }}
        >
          <div
            style={{
              width: 60,
              textAlign: "center",
              color: "#888",
              fontSize: 12,
            }}
          >
            {hour}:00
          </div>
          {dayNumbers.map((day) => {
            const blocks = schedule.filter(
              (s) => s.day === day && s.start <= hour && s.end > hour
            );
            return (
              <div
                key={day}
                style={{
                  flex: 1,
                  textAlign: "center",
                  background: blocks.length ? "#e3f2fd" : undefined,
                  borderLeft: "1px solid #f0f0f0",
                  fontSize: 13,
                  position: "relative",
                  minHeight: 24,
                }}
              >
                {blocks.map(
                  (block, idx) =>
                    block.start === hour && (
                      <div
                        key={block.name + idx}
                        style={{
                          position: "relative",
                          marginBottom: 2,
                          background:
                            block.type === "투어"
                              ? "#90caf9"
                              : block.type === "마사지"
                                ? "#ffe082"
                                : block.type === "픽드랍"
                                  ? "#b2dfdb"
                                  : "#f8bbd0",
                          color: "#222",
                          borderRadius: 4,
                          zIndex: 1,
                          fontWeight: 500,
                          padding: 2,
                          marginTop: idx > 0 ? 2 : 0,
                        }}
                      >
                        {block.name}{" "}
                        {block.type !== "이유" && (
                          <Tag color="blue" style={{ marginLeft: 4 }}>
                            {block.type}
                          </Tag>
                        )}
                        {block.fixed && (
                          <Tag color="red" style={{ marginLeft: 4 }}>
                            고정
                          </Tag>
                        )}
                        {block.type === "이유" && (
                          <span style={{ fontSize: 12, color: "#888" }}>
                            ({block.reasonText})
                          </span>
                        )}
                      </div>
                    )
                )}
              </div>
            );
          })}
        </div>
      ))}
      {/* DAY별 포함/불포함 요약 */}
      <div
        style={{
          display: "flex",
          borderTop: "2px solid #1976d2",
          background: "#f5faff",
          minHeight: 48,
        }}
      >
        <div
          style={{
            width: 60,
            textAlign: "center",
            fontWeight: 500,
            color: "#1976d2",
            padding: 8,
          }}
        >
          포함/불포함
        </div>
        {dayNumbers.map((day) => (
          <div
            key={day}
            style={{
              flex: 1,
              padding: 8,
              borderLeft: "1px solid #e3eafc",
              fontSize: 13,
            }}
          >
            <b>포함:</b>{" "}
            {/* {pkg?.includes?.[day]?.map((v) => v.name).join(", ") || "없음"} */}
            <br />
            <b>불포함:</b>
            {/* {pkg?.excludes?.[day]?.join(", ") || "없음"} */}
          </div>
        ))}
      </div>
    </div>
  );
};

const PackageDetailPage: React.FC = () => {
  const router = useRouter();
  // 패키지 id에 맞는 데이터 추출
  // const pkg = initialPackages.find((p) => p.id === Number(router.query.id)) as
  //   | Package
  //   | undefined;
  const pkg = {
    id: 1,
    name: "패키지 1",
    category: "카테고리 1",
    duration: "1일",
    price: 100000,
  } as Package;

  if (!pkg) {
    return (
      <>
        {<Alert message="패키지를 찾을 수 없습니다." type="error" showIcon />}
      </>
    );
  }

  return (
    <div style={{ maxWidth: 1100, margin: "40px auto", padding: 0 }}>
      <Button
        type="link"
        // icon={<ArrowLeftOutlined />}
        onClick={() => router.back()}
        style={{ marginBottom: 16 }}
      >
        뒤로가기
      </Button>
      <Card bordered style={{ borderRadius: 16, marginBottom: 32 }}>
        <Row gutter={32} align="middle">
          <Col xs={24} md={8}>
            <Image
              src={pkg.img}
              alt={pkg.name}
              style={{
                width: "100%",
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
          </Col>
          <Col xs={24} md={16}>
            <Title level={2} style={{ marginBottom: 0 }}>
              {pkg.name}
            </Title>
            <Space style={{ marginBottom: 8 }}>
              <Tag color="blue">{pkg.category}</Tag>
              <Tag color="geekblue">{pkg.duration}</Tag>
              <Tag color="purple">₩{pkg.price.toLocaleString()}</Tag>
            </Space>
            <Paragraph type="secondary" style={{ margin: "8px 0 0 0" }}>
              {pkg.desc}
            </Paragraph>
          </Col>
        </Row>
      </Card>

      {/* 설명 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이 패키지에 대한 설명</Title>
        <Paragraph>{pkg.desc}</Paragraph>
      </Card>

      {/* 추천 포인트 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이런 분께 추천해요</Title>
        <Paragraph>{pkg.mdReason}</Paragraph>
      </Card>

      {/* 스케줄 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>일정표</Title>
        <Alert
          message="아래는 DAY별 시간표와 실제 투어/마사지/픽드랍 일정이 한눈에 보이도록 시각화한 예시입니다."
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
        {renderScheduleGrid(pkg.schedule, days, dayNumbers)}
      </Card>

      {/* 포함/불포함 사항 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>포함/불포함 안내</Title>
        <Row gutter={32}>
          {dayNumbers.map((day) => (
            <Col key={day} xs={24} md={8}>
              <b>DAY{day}</b>
              <List
                size="small"
                header={<span>포함</span>}
                dataSource={pkg?.includes?.[day] || []}
                renderItem={(item) => <List.Item>{item}</List.Item>}
                locale={{ emptyText: "없음" }}
                style={{ marginBottom: 8 }}
              />
              <List
                size="small"
                header={<span>불포함</span>}
                dataSource={pkg?.excludes?.[day] || []}
                renderItem={(item) => <List.Item>{item}</List.Item>}
                locale={{ emptyText: "없음" }}
              />
            </Col>
          ))}
        </Row>
      </Card>

      {/* 견적서 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>견적 및 결제 안내</Title>
        <Descriptions bordered column={2} size="middle">
          <Descriptions.Item label="결제 방식">{pkg.payType}</Descriptions.Item>
          <Descriptions.Item label="1인 금액">
            ₩{pkg.price.toLocaleString()}
          </Descriptions.Item>
        </Descriptions>
        <Paragraph style={{ marginTop: 8 }}>{pkg.estimate}</Paragraph>
      </Card>

      {/* 쿠폰/무료 서비스 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>할인 및 무료 서비스</Title>
        <Paragraph>{pkg.coupon}</Paragraph>
      </Card>

      {/* 어필 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이 패키지만의 특별 혜택</Title>
        <Paragraph>{pkg.appeal}</Paragraph>
      </Card>

      {/* 후기 섹션 제거 */}
    </div>
  );
};

export default PackageDetailPage;
