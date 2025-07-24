import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from './utils/makeColumn'
import { useQuery } from '@tanstack/react-query'
import { css } from '@emotion/react'
import { Coupon } from '../../types/coupon'
import CouponEditModal from './components/CouponEditModal'

const { Title } = Typography

const CouponList = () => {
  const router = useRouter()
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isCreateMode, setIsCreateMode] = useState(false)

  const handleEditCoupon = (coupon: Coupon) => {
    setEditingCoupon(coupon)
    setIsCreateMode(false)
    setIsModalVisible(true)
  }

  const handleCreateCoupon = () => {
    setEditingCoupon(null)
    setIsCreateMode(true)
    setIsModalVisible(true)
  }

  const handleModalCancel = () => {
    setIsModalVisible(false)
    setEditingCoupon(null)
    setIsCreateMode(false)
  }

  const columns = makeColumn(router, handleEditCoupon)

  const { data: coupons, isLoading } = useQuery({
    queryKey: ['coupons'],
    queryFn: async (): Promise<Coupon[]> => {
      const response = await fetch('http://localhost:3000/api/coupons')
      const data = await response.json()
      return data.data
    },
  })

  return (
    <div css={WrapperCSS}>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          padding: 32,
        }}
      >
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            쿠폰
          </Title>
          <Button type="primary" onClick={handleCreateCoupon}>
            쿠폰 만들기
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={coupons}
          rowKey="id"
          pagination={false}
          bordered
          loading={isLoading}
          size="small"
        />
      </Card>

      <CouponEditModal
        visible={isModalVisible}
        onCancel={handleModalCancel}
        coupon={editingCoupon}
        isCreate={isCreateMode}
      />
    </div>
  )
}

export default CouponList

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
