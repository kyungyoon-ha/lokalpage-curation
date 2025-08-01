import { useRouter } from 'next/router'
import { ColumnsType } from 'antd/es/table'
import { Button, Space } from 'antd'
import { Schedule } from '../../../types/schedule'

export const makeColumn = (
  router: ReturnType<typeof useRouter>,
  onEditSchedule: (schedule: Schedule) => void,
): ColumnsType<Schedule> => [
  {
    title: '제목',
    dataIndex: 'title',
    key: 'title',
    align: 'center' as const,
  },
  {
    title: '일차',
    dataIndex: 'day',
    width: 50,
    key: 'day',
    align: 'center' as const,
  },
  {
    title: '시작 시간',
    dataIndex: 'startTime',
    width: 80,
    key: 'startTime',
    align: 'center' as const,
  },
  {
    title: '소요 시간',
    dataIndex: 'duration',
    width: 80,
    key: 'duration',
    align: 'center' as const,
    render: (duration: number) => `${duration}시간`,
  },
  {
    title: '타입',
    dataIndex: 'type',
    width: 80,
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
    title: '스케줄 액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Schedule) => (
      <Space>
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
