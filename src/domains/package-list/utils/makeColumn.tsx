import { Space, Tag } from 'antd'
import { ColumnsType } from 'antd/es/table'
import { Button } from 'antd'
import { useRouter } from 'next/router'
import PackageDeleteButton from '../components/PackageDeleteButton'
import formatCategory from '@/utils/formatCategory'
import formatRegion from '@/utils/formatRegion'
import { safeJsonParse } from '@/utils/safeJsonParse'
import { Package } from '@/types/package'
import { EditOutlined } from '@ant-design/icons'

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
        </div>
      </Space>
    ),
  },
  {
    title: '기간',
    key: 'title',
    render: (data: Package) => (
      <Space direction="vertical" size={0}>
        <b>{data.duration}박</b>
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
    title: '지역',
    key: 'regions',
    width: 60,
    render: (data: Package) => {
      return (
        <div style={{ fontSize: 13 }}>
          {data.regions.map((region) => (
            <Tag
              key={region}
              color={formatRegion(region).color}
              style={{ marginRight: 4, marginBottom: 4 }}
            >
              {formatRegion(region).label}
            </Tag>
          ))}
        </div>
      )
    },
  },
  {
    title: '쿠폰수',
    key: 'couponCount',
    width: 60,
    render: (_: unknown, record: Package) => {
      let couponIds: string[] = []

      if (Array.isArray(record.couponIds)) {
        couponIds = record.couponIds
      } else if (typeof record.couponIds === 'string') {
        couponIds = safeJsonParse(record.couponIds, []) as string[]
      }

      return <div style={{ fontSize: 13 }}>{couponIds?.length || 0}</div>
    },
  },

  {
    title: '생성자',
    key: 'createdBy',
    render: (_: unknown, record: Package) => (
      <div style={{ fontSize: 13 }}>{record.createdBy}</div>
    ),
  },
  {
    title: '패키지 액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Package) => (
      <Space>
        <Button
          size="small"
          onClick={() =>
            router.push(`/workspace/package/form-basic?packageId=${record.id}`)
          }
          icon={<EditOutlined />}
        >
          정보수정
        </Button>

        <Button
          size="small"
          onClick={() =>
            router.push(
              `/workspace/package/form-schedule?packageId=${record.id}`,
            )
          }
          icon={<EditOutlined />}
        >
          일정수정
        </Button>
        <PackageDeleteButton packageId={record.id} />
      </Space>
    ),
  },
]
