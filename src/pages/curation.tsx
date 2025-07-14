import React from "react";
import { Table, Button, Space, Typography, Card } from "antd";
import { useRouter } from "next/router";
import type { ColumnsType } from "antd/es/table";
import type { NextRouter } from "next/router";

const { Title } = Typography;

type Curation = {
  id: number;
  customerName: string;
  startDate: string;
  peopleCount: number;
  duration: string; // 여행기간 추가
  packages: { title: string }[];
  createdAt: string;
  router?: NextRouter;
};

// 샘플 큐레이션 데이터
const sampleCurations: Curation[] = [
  {
    id: 1,
    customerName: "홍길동",
    startDate: "2024-07-01",
    peopleCount: 3,
    duration: "3박 5일",
    packages: [
      { title: "지친 직장인들을 위한 피로회복 마사지" },
      { title: "여자 둘이 많이하는 투어" },
    ],
    createdAt: "2024-06-01T10:00:00Z",
  },
  {
    id: 2,
    customerName: "김영희",
    startDate: "2024-08-10",
    peopleCount: 2,
    duration: "4박 5일",
    packages: [
      { title: "어르신 가족 단체 관광" },
      { title: "인스타그램 투어" },
    ],
    createdAt: "2024-06-10T15:30:00Z",
  },
];

const columns = (
  router: ReturnType<typeof useRouter>
): ColumnsType<Curation> => [
  {
    title: "고객명",
    dataIndex: "customerName",
    key: "customerName",
    align: "center" as const,
  },
  {
    title: "출발일",
    dataIndex: "startDate",
    key: "startDate",
    align: "center" as const,
  },
  {
    title: "여행기간",
    dataIndex: "duration",
    key: "duration",
    align: "center" as const,
  },
  {
    title: "인원",
    dataIndex: "peopleCount",
    key: "peopleCount",
    align: "center" as const,
    render: (v: number) => `${v}명`,
  },
  {
    title: "패키지 수",
    dataIndex: "packages",
    key: "packages",
    align: "center" as const,
    render: (pkgs: { title: string }[]) => pkgs.length,
  },
  {
    title: "생성일",
    dataIndex: "createdAt",
    key: "createdAt",
    align: "center" as const,
    render: (v: string) => v.slice(0, 10),
  },
  {
    title: "상세",
    key: "action",
    align: "center" as const,
    render: (_: unknown, record: Curation) => (
      <Button
        type="primary"
        onClick={() => router.push(`/curation/${record.id}`)}
      >
        상세보기
      </Button>
    ),
  },
];

const CurationListPage: React.FC = () => {
  const router = useRouter();
  const dataSource = sampleCurations;
  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "40px auto",
        padding: 24,
      }}
    >
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          padding: 32,
        }}
      >
        <Space
          style={{
            width: "100%",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            로컬페이지 큐레이션
          </Title>
          <Button type="primary" onClick={() => router.push("/admin")}>
            큐레이션 만들기
          </Button>
        </Space>
        <Table
          columns={columns(router)}
          dataSource={dataSource}
          rowKey="id"
          pagination={false}
          bordered
        />
      </Card>
    </div>
  );
};

export default CurationListPage;
