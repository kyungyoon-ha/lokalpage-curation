import React, { useMemo } from 'react'
import { Card, Typography, Select, Tag, message, Spin, Form } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchListCoupon } from '../../../lib/coupon'

const { Title } = Typography
const { Option } = Select

interface Props {
  name?: string
}

const PackageFormBasicCoupon = ({ name = 'couponIds' }: Props) => {
  // Form 인스턴스 가져오기
  const form = Form.useFormInstance()

  // 폼 값 실시간 감시
  const selectedCouponIds = Form.useWatch(name, form) || []

  // 전체 쿠폰 목록 가져오기
  const { data: allCouponsData, isLoading } = useQuery({
    queryKey: ['list-coupon', { couponIds: [] }],
    queryFn: () => fetchListCoupon({ couponIds: [] }),
  })

  const allCoupons = allCouponsData?.data || []

  // 선택된 쿠폰 목록을 useMemo로 계산
  const selectedCoupons = useMemo(() => {
    return allCoupons.filter((coupon) => selectedCouponIds.includes(coupon.id))
  }, [allCoupons, selectedCouponIds])

  // 쿠폰 추가
  const handleAddCoupon = (couponId: string) => {
    if (selectedCouponIds.includes(couponId)) {
      message.warning('이미 추가된 쿠폰입니다.')
      return
    }

    const newCouponIds = [...selectedCouponIds, couponId]
    form.setFieldValue(name, newCouponIds)
    message.success('쿠폰이 추가되었습니다.')
  }

  // 쿠폰 삭제
  const handleRemoveCoupon = (couponId: string) => {
    const newCouponIds = selectedCouponIds.filter((id) => id !== couponId)
    form.setFieldValue(name, newCouponIds)
    message.success('쿠폰이 제거되었습니다.')
  }

  // 선택 가능한 쿠폰 목록 (이미 선택된 쿠폰 제외)
  const availableCoupons = allCoupons.filter(
    (coupon) => !selectedCouponIds.includes(coupon.id),
  )

  return (
    <Card>
      <Title level={4}>쿠폰</Title>

      <Form.Item name={name} hidden>
        <input />
      </Form.Item>

      {isLoading ? (
        <Spin />
      ) : (
        <>
          {/* 쿠폰 추가 */}
          <div style={{ marginBottom: 16 }}>
            <Select
              placeholder="쿠폰을 선택하세요"
              style={{ width: 300 }}
              onSelect={handleAddCoupon}
              showSearch
              filterOption={(input, option) =>
                (option?.children as unknown as string)
                  ?.toLowerCase()
                  .includes(input.toLowerCase())
              }
            >
              {availableCoupons.map((coupon) => (
                <Option key={coupon.id} value={coupon.id}>
                  {coupon.title} - {coupon.category}
                </Option>
              ))}
            </Select>
          </div>

          {/* 선택된 쿠폰 목록 */}
          <div>
            <h4>선택된 쿠폰 ({selectedCoupons.length})</h4>
            {selectedCoupons.length === 0 ? (
              <p style={{ color: '#999' }}>선택된 쿠폰이 없습니다.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selectedCoupons.map((coupon) => (
                  <Tag
                    key={coupon.id}
                    closable
                    onClose={() => handleRemoveCoupon(coupon.id)}
                    style={{
                      padding: '4px 8px',
                      margin: '4px 0',
                      fontSize: '12px',
                    }}
                  >
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      <span>{coupon.title}</span>
                      <Tag color="blue" style={{ fontSize: '10px' }}>
                        {coupon.category}
                      </Tag>
                      <span style={{ color: '#666' }}>
                        {coupon.balance.toLocaleString()}원
                      </span>
                    </div>
                  </Tag>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  )
}

export default PackageFormBasicCoupon
