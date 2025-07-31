import { Card, Skeleton } from 'antd'

const PackageDetailCouponLoading = () => {
  return (
    <Card
      bordered
      style={{
        marginBottom: 24,
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      <Skeleton active />
    </Card>
  )
}

export default PackageDetailCouponLoading
