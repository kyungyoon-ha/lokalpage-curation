import { fetchDeleteCoupon } from '@/lib/coupon'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, message, Popconfirm } from 'antd'
import { useState } from 'react'
import { DeleteOutlined } from '@ant-design/icons'

interface Props {
  couponId: string
}

const CouponDelete = ({ couponId }: Props) => {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)

  const { mutate: deleteCoupon } = useMutation({
    mutationFn: () => fetchDeleteCoupon({ id: couponId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['search-coupon'] })
      message.success('쿠폰이 삭제되었습니다.')
      setIsOpen(false)
    },
  })

  return (
    <Popconfirm
      title="정말 삭제하시겠습니까?"
      onConfirm={() => deleteCoupon()}
      okText="삭제"
      cancelText="취소"
      open={isOpen}
      onCancel={() => setIsOpen(false)}
    >
      <Button
        danger
        size="small"
        onClick={() => setIsOpen(true)}
        icon={<DeleteOutlined />}
      >
        삭제
      </Button>
    </Popconfirm>
  )
}

export default CouponDelete
