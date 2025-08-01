import { useRouter } from 'next/router'
import { ColumnsType } from 'antd/es/table'
import { Button } from 'antd'
import { formatNumber } from '../../../utils/formatNumber'
import { Space } from 'antd'
import Link from 'next/link'
import { format } from 'date-fns'
import CurationDeleteButton from '@/domains/curation-list/components/CurationDeleteButton'
import CurationStateButton from '../components/CurationStateButton'

export const makeColumn = (
  router: ReturnType<typeof useRouter>,
): ColumnsType<Curation> => [
  {
    title: '고객명',
    dataIndex: 'customerName',
    key: 'customerName',
    align: 'center' as const,
  },
  // {
  //   title: '상태',
  //   dataIndex: 'state',
  //   key: 'state',
  //   align: 'center' as const,
  //   render: (state: CurationState) => {
  //     const colorMap = {
  //       PENDING: { color: 'blue', label: '대기' },
  //       CONFIRMED: { color: 'green', label: '확정' },
  //       CANCELLED: { color: 'red', label: '취소' },
  //       COMPLETED: { color: 'purple', label: '완료' },
  //     }

  //     return (
  //       <Tag color={colorMap[state as keyof typeof colorMap].color}>
  //         {colorMap[state as keyof typeof colorMap].label}
  //       </Tag>
  //     )
  //   },
  // },
  {
    title: '상태 변경',
    dataIndex: 'state',
    key: 'state',
    align: 'center' as const,
    render: (state: CurationState, record: Curation) => {
      return <CurationStateButton id={record.id} state={state} />
    },
  },
  {
    title: '출발일',
    dataIndex: 'startDate',
    key: 'startDate',
    align: 'center' as const,
  },
  {
    title: '여행기간',
    dataIndex: 'duration',
    key: 'duration',
    align: 'center' as const,
  },
  {
    title: '성인수',
    dataIndex: 'amountAdult',
    key: 'amountAdult',
    align: 'center' as const,
    render: (value: number) => formatNumber(value),
  },
  {
    title: '아동수',
    dataIndex: 'amountKid',
    key: 'amountKid',
    align: 'center' as const,
    render: (value: number) => formatNumber(value),
  },
  {
    title: '패키지 수',
    dataIndex: 'packageIds',
    key: 'packageIds',
    align: 'center' as const,
    render: (pkgs: string[]) => pkgs.length,
  },
  {
    title: '생성일',
    dataIndex: 'createdAt',
    key: 'createdAt',
    align: 'center' as const,
    render: (dateString: string) => {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return isNaN(date.getTime()) ? '-' : format(date, 'yyyy-MM-dd')
    },
  },
  {
    title: '큐레이션 액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Curation) => (
      <Space>
        <Link href={`/curation/${record.id}`} passHref>
          <Button size="small">👁️ 상세</Button>
        </Link>
        <Button
          size="small"
          onClick={() => router.push(`/curation/form?id=${record.id}`)}
        >
          ✏️ 수정
        </Button>
        <CurationDeleteButton id={record.id} />
      </Space>
    ),
  },
]
