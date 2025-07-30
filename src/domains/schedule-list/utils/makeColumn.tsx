import { useRouter } from 'next/router'
import { ColumnsType } from 'antd/es/table'
import { Button, Space } from 'antd'
import { formatNumber } from '../../../utils/formatNumber'
import Link from 'next/link'
import { Schedule } from '../../../types/schedule'

export const makeColumn = (
  router: ReturnType<typeof useRouter>,
  onEditSchedule: (schedule: Schedule) => void,
): ColumnsType<Schedule> => [
  {
    title: '패키지 ID',
    dataIndex: 'packageId',
    key: 'packageId',
    align: 'center' as const,
  },
  {
    title: '제목',
    dataIndex: 'title',
    key: 'title',
    align: 'center' as const,
  },
  {
    title: '일차',
    dataIndex: 'day',
    key: 'day',
    align: 'center' as const,
  },
  {
    title: '시작 시간',
    dataIndex: 'startTime',
    key: 'startTime',
    align: 'center' as const,
  },
  {
    title: '소요 시간',
    dataIndex: 'duration',
    key: 'duration',
    align: 'center' as const,
    render: (duration: number) => `${duration}시간`,
  },
  {
    title: '타입',
    dataIndex: 'type',
    key: 'type',
    align: 'center' as const,
  },
  {
    title: '설명',
    dataIndex: 'description',
    key: 'description',
    align: 'center' as const,
    ellipsis: true,
  },
  {
    title: '금액',
    dataIndex: 'amount',
    key: 'amount',
    align: 'center' as const,
    render: (amount: number) => `₩${formatNumber(amount)}`,
  },
  {
    title: '보증금',
    dataIndex: 'deposit',
    key: 'deposit',
    align: 'center' as const,
    render: (deposit: number) => `₩${formatNumber(deposit)}`,
  },
  {
    title: '잔액',
    dataIndex: 'balance',
    key: 'balance',
    align: 'center' as const,
    render: (balance: number) => `₩${formatNumber(balance)}`,
  },
  {
    title: '액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Schedule) => (
      <Space>
        <Link href={`/schedule/${record.id}`} passHref>
          <Button size="small">👁️ 상세</Button>
        </Link>
        <Button size="small" onClick={() => onEditSchedule(record)}>
          ✏️ 수정
        </Button>
        <Button
          size="small"
          danger
          onClick={() => {
            if (confirm('정말 삭제하시겠습니까?')) {
              // 삭제 로직 구현
              console.log('Delete schedule:', record.id)
            }
          }}
        >
          🗑️ 삭제
        </Button>
      </Space>
    ),
  },
]
