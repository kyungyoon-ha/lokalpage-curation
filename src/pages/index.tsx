import React from "react";
import { Card, Typography, Button, Row, Col, Space } from "antd";
// import {
//   RocketOutlined,
//   StarOutlined,
//   SmileOutlined,
//   ArrowRightOutlined,
// } from "@ant-design/icons";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

const { Title, Paragraph, Text } = Typography;

const features = [
  {
    // icon: <RocketOutlined style={{ fontSize: 32, color: "#1976d2" }} />,
    title: "초간편 여행 큐레이션",
    desc: "여행 목적, 취향, 예산에 맞춘 맞춤형 패키지와 일정을 한 번에!",
  },
  {
    // icon: <StarOutlined style={{ fontSize: 32, color: "#ff9800" }} />,
    title: "MD가 직접 고른 추천",
    desc: "현지 전문가와 MD가 직접 검증한 프리미엄 여행 상품만 선별",
  },
  {
    // icon: <SmileOutlined style={{ fontSize: 32, color: "#43a047" }} />,
    title: "견적/상담/예약까지 원스톱",
    desc: "상담부터 견적, 예약, 결제까지 한 번에 쉽고 빠르게!",
  },
];

const Home = () => {
  const router = useRouter();
  const { data: curations } = useSuspenseQuery({
    queryKey: ["curations"],
    queryFn: async (): Promise<Curation[]> => {
      const response = await fetch("http://localhost:3000/api/curations");
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return data.data;
    },
  });

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #f5faff 0%, #e3eafc 100%)",
        padding: "0 0 60px 0",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "60px 16px 0 16px",
          textAlign: "center",
        }}
      >
        <Title
          level={1}
          style={{
            fontWeight: 900,
            fontSize: 48,
            letterSpacing: 2,
            color: "#1976d2",
            marginBottom: 8,
          }}
        >
          LOKALPAGE CURATION
        </Title>
        <Paragraph style={{ fontSize: 20, color: "#555", marginBottom: 32 }}>
          여행의 모든 순간을 큐레이션하다.
          <br />
          쉽고 빠른 맞춤 여행 패키지, 지금 경험해보세요!
        </Paragraph>
        <Button
          type="primary"
          size="large"
          // icon={<ArrowRightOutlined />}
          href="/curation"
          style={{
            fontWeight: 600,
            fontSize: 18,
            height: 48,
            padding: "0 32px",
            marginBottom: 40,
          }}
        >
          큐레이션 둘러보기
        </Button>

        {/* 큐레이션 데이터 표시 */}
        {curations && curations.length > 0 && (
          <div style={{ marginBottom: 40 }}>
            <Title level={3}>최근 큐레이션</Title>
            <Row gutter={[16, 16]} justify="center">
              {curations.slice(0, 3).map((curation) => (
                <Col xs={24} md={8} key={curation.id}>
                  <Card
                    style={{
                      borderRadius: 12,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      background: "#fff",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      router.push(`/curation/${curation.id}`);
                    }}
                  >
                    <Text strong style={{ fontSize: 16 }}>
                      {curation.customerName}님의 큐레이션
                    </Text>
                    <br />
                    <Text style={{ color: "#666", fontSize: 14 }}>
                      {curation.amountAdult + curation.amountKid}명 •{" "}
                      {curation.duration}
                    </Text>
                    <br />
                    <Text style={{ color: "#1976d2", fontSize: 12 }}>
                      {curation.startDate}
                    </Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}

        <Row gutter={[32, 32]} justify="center" style={{ marginTop: 0 }}>
          {features.map((f, i) => (
            <Col xs={24} md={8} key={i}>
              <Card
                bordered={false}
                style={{
                  borderRadius: 16,
                  boxShadow: "0 2px 16px rgba(25,118,210,0.07)",
                  minHeight: 220,
                  background: "#fff",
                }}
              >
                <Space
                  direction="vertical"
                  size={16}
                  align="center"
                  style={{ width: "100%" }}
                >
                  {/* {f.icon} */}
                  <Text strong style={{ fontSize: 20 }}>
                    {f.title}
                  </Text>
                  <Text style={{ color: "#666", fontSize: 15 }}>{f.desc}</Text>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
        <div
          style={{
            marginTop: 56,
            color: "#888",
            fontSize: 15,
            letterSpacing: 1,
          }}
        >
          © 2024 LOKALPAGE CURATION. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Home;
