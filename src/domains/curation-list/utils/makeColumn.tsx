import { useRouter } from "next/router";
import { ColumnsType } from "antd/es/table";
import { Button, Tag } from "antd";
import { formatNumber } from "../../../utils/formatNumber";

export const makeColumn = (
  router: ReturnType<typeof useRouter>
): ColumnsType<Curation> => [
  {
    title: "고객명",
    dataIndex: "customerName",
    key: "customerName",
    align: "center" as const,
  },
  {
    title: "상태",
    dataIndex: "state",
    key: "state",
    align: "center" as const,
    render: (state: CurationState) => {
      const colorMap = {
        PENDING: { color: "blue", label: "대기" },
        CONFIRMED: { color: "green", label: "확정" },
        CANCELLED: { color: "red", label: "취소" },
        COMPLETED: { color: "purple", label: "완료" },
      };

      return (
        <Tag color={colorMap[state as keyof typeof colorMap].color}>
          {colorMap[state as keyof typeof colorMap].label}
        </Tag>
      );
    },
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
    title: "성인수",
    dataIndex: "amountAdult",
    key: "amountAdult",
    align: "center" as const,
    render: (value: number) => formatNumber(value),
  },
  {
    title: "아동수",
    dataIndex: "amountKid",
    key: "amountKid",
    align: "center" as const,
    render: (value: number) => formatNumber(value),
  },
  {
    title: "패키지 수",
    dataIndex: "packageIds",
    key: "packageIds",
    align: "center" as const,
    render: (pkgs: string[]) => pkgs.length,
  },
  {
    title: "생성일",
    dataIndex: "createdAt",
    key: "createdAt",
    align: "center" as const,
    render: (v: string) => v?.slice(0, 10),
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
