import { useRouter } from 'next/router'
import { ColumnsType } from 'antd/es/table'
import { Button, Tag, Space } from 'antd'
import { formatNumber } from '../../../utils/formatNumber'
import { Coupon, CouponCategory } from '../../../types/coupon'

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
    title: '할인',
    dataIndex: 'discount',
    key: 'discount',
    align: 'center' as const,
    render: (discount: number) => `₩${formatNumber(discount)}`,
  },
  {
    title: '카테고리',
    dataIndex: 'category',
    key: 'category',
    align: 'center' as const,
    render: (category: CouponCategory) => {
      const colorMap = {
        CACAOTREE_COUPON: { color: 'blue', label: '카카오트리' },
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
    title: '액션',
    key: 'action',
    align: 'center' as const,
    render: (_: unknown, record: Coupon) => (
      <Space>
        <Button size="small" onClick={() => onEditCoupon(record)}>
          ✏️ 수정
        </Button>
        <Button
          size="small"
          danger
          onClick={() => {
            if (confirm('정말 삭제하시겠습니까?')) {
              // 삭제 로직 구현
              console.log('Delete coupon:', record.id)
            }
          }}
        >
          🗑️ 삭제
        </Button>
      </Space>
    ),
  },
]
