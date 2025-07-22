import { Space, Tag } from 'antd'
import { ColumnsType } from 'antd/es/table'
import Link from 'next/link'
import { Button } from 'antd'
import { useRouter } from 'next/router'
import { formatNumber } from '../../../utils/formatNumber'
import PackageDeleteButton from '../components/PackageDeleteButton'
import formatCategory from '@/utils/formatCategory'

export const makeColumn = (
  router: ReturnType<typeof useRouter>,
): ColumnsType<Package> => [
  {
    title: '패키지명',
    key: 'title',
    render: (data: Package) => (
      <Space direction="vertical" size={0}>
        <b>{data.title}</b>
        <div style={{ fontSize: 12, color: '#888' }}>
          {data.categorys.map((category) => (
            <Tag key={category} color={formatCategory(category).color}>
              {formatCategory(category).label}
            </Tag>
          ))}
          | {data.duration}박
        </div>
      </Space>
    ),
  },
  {
    title: '설명',
    key: 'desc',
    render: (_: unknown, record: Package) => (
      <div style={{ maxWidth: 180, whiteSpace: 'pre-line', fontSize: 13 }}>
        {record.description?.slice(0, 40) || ''}
      </div>
    ),
  },

  {
    title: '잔금',
    key: 'estimate',
    render: (_: unknown, record: Package) => (
      <div style={{ fontSize: 13 }}>{formatNumber(record.deposit)}페소</div>
    ),
  },
  {
    title: '예약금',
    key: 'deposit',
    render: (_: unknown, record: Package) => (
      <div style={{ fontSize: 13 }}>{formatNumber(record.deposit)}원</div>
    ),
  },
  {
    title: '생성자',
    key: 'createdBy',
    render: (_: unknown, record: Package) => (
      <div style={{ fontSize: 13 }}>{record.createdBy}</div>
    ),
  },
  {
    title: '액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Package) => (
      <Space>
        <Link href={`/package/${record.id}`} passHref>
          <Button size="small">👁️ 상세</Button>
        </Link>
        <Button
          size="small"
          onClick={() => router.push(`/package/form?id=${record.id}`)}
        >
          ✏️ 수정
        </Button>
        <PackageDeleteButton id={record.id} />
      </Space>
    ),
  },
]
