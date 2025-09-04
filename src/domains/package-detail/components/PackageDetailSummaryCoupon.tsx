import { Coupon } from '@/types/coupon'
import { css } from '@emotion/react'
import { Typography, Table } from 'antd'
import { useMediaQuery } from 'react-responsive'

const { Text } = Typography

interface Props {
  coupons: Coupon[]
}

const PackageDetailSummaryCoupon = ({ coupons }: Props) => {
  const isMobile = useMediaQuery({ maxWidth: 768 })

  const couponData =
    coupons?.map((coupon, index) => ({
      key: coupon.id,
      no: index + 1,
      title: coupon.title,
      description: coupon.description,
      depositDiscount: coupon.deposit,
      balanceDiscount: coupon.balance,
    })) || []

  const columns = [
    {
      title: 'NO.',
      dataIndex: 'no',
      key: 'no',
      align: 'center' as const,
      render: (no: number) => <Text css={TableTextCSS}>{no}</Text>,
    },
    {
      title: 'COUPON',
      dataIndex: 'title',
      key: 'title',

      align: 'center' as const,
      render: (title: string) => <Text css={TableTextCSS}>{title}</Text>,
    },
    {
      title: 'DESCRIPTION',
      dataIndex: 'description',
      key: 'description',
      render: (description: string) => (
        <Text css={TableTextCSS}>{description}</Text>
      ),
    },

    {
      title: 'BALANCE',
      dataIndex: 'balanceDiscount',
      key: 'balanceDiscount',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (balance: number) => (
        <Text>-{balance?.toLocaleString()} 페소</Text>
      ),
    },
    {
      title: 'DEPOSIT',
      dataIndex: 'depositDiscount',
      key: 'depositDiscount',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (deposit: number) => <Text>-{deposit?.toLocaleString()} 원</Text>,
    },
  ]

  if (couponData.length === 0) {
    return null
  }

  return (
    <div css={QuotationContentCSS}>
      <Text css={IntroTextCSS}>아래와 같이 쿠폰을 적용합니다.</Text>

      <Table
        columns={columns}
        dataSource={couponData}
        pagination={false}
        size="small"
        css={QuotationTableCSS}
        bordered
      />
    </div>
  )
}

export default PackageDetailSummaryCoupon

const QuotationContentCSS = css`
  margin-bottom: 30px;
`

const TableTextCSS = css`
  font-size: 14px;
  color: #333;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`

const IntroTextCSS = css`
  display: block;
  margin-bottom: 20px;
  font-size: 16px;
  color: #333;
  font-weight: 500;
`

const QuotationTableCSS = css`
  .ant-table-thead > tr > th {
    background: #fafafa;
    font-weight: 700;
    color: #333;
    text-align: center;
    border: 1px solid #d9d9d9;
  }

  .ant-table-tbody > tr > td {
    border: 1px solid #d9d9d9;
    padding: 12px 8px;
  }

  .ant-table-tbody > tr:hover > td {
    background: #f5f5f5;
  }

  @media (max-width: 768px) {
    .ant-table {
      font-size: 11px;
    }

    .ant-table-thead > tr > th {
      padding: 8px 4px;
      font-size: 10px;
    }

    .ant-table-tbody > tr > td {
      padding: 6px 4px;
    }
  }
`
