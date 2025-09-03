import { ColumnsType } from 'antd/es/table'
import { CurationPackage } from '@/types/curationPackage'
import { Button, Space } from 'antd'
import CurationPriceTableDelete from '../../curation-form-price/components/CurationPriceTableDelete'
import { formatNumber } from '@/utils/formatNumber'
import { EditOutlined } from '@ant-design/icons'

export const makeColumn = (
  onEditCurationPackage: (curationPackage: CurationPackage) => void,
): ColumnsType<CurationPackage> => [
  {
    title: '패키지 이름',
    dataIndex: 'title',
    key: 'title',
  },
  {
    title: '가격 상세',
    dataIndex: 'description',
    key: 'description',
    ellipsis: true,
  },
  {
    title: '개수',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: '예약금 (KRW)',
    dataIndex: 'deposit',
    key: 'deposit',
    render: (value: number) => <span>₩{formatNumber(value)}</span>,
  },
  {
    title: '잔금 (PHP)',
    dataIndex: 'balance',
    key: 'balance',
    render: (value: number) => <span>₱{formatNumber(value)}</span>,
  },

  {
    title: '가격 액션',
    key: 'action',
    align: 'center' as const,

    render: (data: CurationPackage) => (
      <Space>
        <Button
          size="small"
          onClick={() => onEditCurationPackage(data)}
          icon={<EditOutlined />}
        >
          수정
        </Button>
        <CurationPriceTableDelete curationPackageId={data.id} />
      </Space>
    ),
  },
]
