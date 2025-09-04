import { Typography } from 'antd'
import { css } from '@emotion/react'
import { CurationPackage } from '@/types/curationPackage'
import { Coupon } from '@/types/coupon'

const { Text } = Typography

interface Props {
  curationPackages: CurationPackage[]
  coupons: Coupon[]
}

const PackageDetailSummaryTotal = ({ curationPackages, coupons }: Props) => {
  const totalDeposit = curationPackages.reduce(
    (sum: number, cp: CurationPackage) => sum + cp.deposit,
    0,
  )
  const totalBalance = curationPackages.reduce(
    (sum: number, cp: CurationPackage) => sum + cp.balance,
    0,
  )

  const finalDeposit =
    totalDeposit -
    (coupons ? coupons.reduce((sum, coupon) => sum + coupon.deposit, 0) : 0)
  const finalBalance =
    totalBalance -
    (coupons ? coupons.reduce((sum, coupon) => sum + coupon.balance, 0) : 0)

  return (
    <div css={TotalSectionCSS}>
      <div css={TotalRowCSS}>
        <Text css={TotalLabelCSS}>잔금 합계(₱):</Text>
        <Text css={TotalValueCSS}>{finalBalance?.toLocaleString()} 페소</Text>
      </div>
      <div css={TotalRowCSS}>
        <Text css={TotalLabelCSS}>예약금 합계(₩):</Text>
        <Text css={GrandTotalValueCSS}>
          {finalDeposit?.toLocaleString()} 원
        </Text>
      </div>
    </div>
  )
}

export default PackageDetailSummaryTotal

const TotalSectionCSS = css`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
`

const TotalRowCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;

  &:last-child {
    margin-bottom: 0;
    padding-top: 10px;
    border-top: 2px solid #d9d9d9;
  }
`

const TotalLabelCSS = css`
  font-size: 16px;
  font-weight: 600;
  color: #333;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`

const TotalValueCSS = css`
  font-size: 16px;
  font-weight: 600;
  color: #1890ff;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`

const GrandTotalValueCSS = css`
  font-size: 16px;
  font-weight: 600;
  color: #ff6b35;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`
