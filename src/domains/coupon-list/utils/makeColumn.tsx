import { useRouter } from 'next/router'
import { ColumnsType } from 'antd/es/table'
import { Button, Tag, Space } from 'antd'
import { formatNumber } from '../../../utils/formatNumber'
import { Coupon, CouponCategory } from '../../../types/coupon'
import CouponDelete from '../components/CouponDelete'
import { EditOutlined } from '@ant-design/icons'
export const makeColumn = (
  router: ReturnType<typeof useRouter>,
  onEditCoupon: (coupon: Coupon) => void,
): ColumnsType<Coupon> => [
  {
    title: '쿠폰명',
    dataIndex: 'title',
    key: 'title',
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
    title: '잔금 할인',
    dataIndex: 'balance',
    key: 'balance',
    width: 100,
    align: 'center' as const,
    render: (balance: number) => `₱${formatNumber(balance)}`,
  },
  {
    title: '예약금 할인',
    dataIndex: 'deposit',
    key: 'deposit',
    width: 100,
    align: 'center' as const,
    render: (deposit: number) => `₩${formatNumber(deposit)}`,
  },
  {
    title: '카테고리',
    dataIndex: 'category',
    key: 'category',
    width: 80,
    align: 'center' as const,
    render: (category: CouponCategory) => {
      const colorMap = {
        CACAOTREE_COUPON: { color: 'blue', label: '카카오트리' },
        RESTAURANT_COUPON: { color: 'red', label: '식당' },
        CAR_COUPON: { color: 'green', label: '차량' },
        B2B_COUPON: { color: 'purple', label: 'B2B' },
        VIP_COUPON: { color: 'gold', label: 'VIP' },
      }

      return (
        <Tag color={colorMap[category]?.color || 'default'}>
          {colorMap[category]?.label || category}
        </Tag>
      )
    },
  },
  {
    title: '쿠폰 액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Coupon) => (
      <Space>
        <Button
          size="small"
          onClick={() => onEditCoupon(record)}
          icon={<EditOutlined />}
        >
          수정
        </Button>
        <CouponDelete couponId={record.id} />
      </Space>
    ),
  },
]
