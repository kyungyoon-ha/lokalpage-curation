import { Typography } from 'antd'
import { css } from '@emotion/react'

const { Text } = Typography

interface Props {
  grandTotal: number
}

const PackageDetailSummaryTotal = ({ grandTotal }: Props) => {
  return (
    <div css={TotalSectionCSS}>
      <div css={TotalRowCSS}>
        <Text css={TotalLabelCSS}>합계(공급가액/KRW):</Text>
        <Text css={TotalValueCSS}>₩{grandTotal.toLocaleString()}</Text>
      </div>
      <div css={TotalRowCSS}>
        <Text css={TotalLabelCSS}>총합계(KRW):</Text>
        <Text css={GrandTotalValueCSS}>₩{grandTotal.toLocaleString()}</Text>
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
  font-size: 20px;
  font-weight: 800;
  color: #ff6b35;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`
