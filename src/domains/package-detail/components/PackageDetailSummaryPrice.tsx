import { CurationPackage } from '@/types/curationPackage'
import { css } from '@emotion/react'
import { Typography, Table } from 'antd'
import { useMediaQuery } from 'react-responsive'

const { Text } = Typography

interface Props {
  curationPackages: CurationPackage[]
}

const PackageDetailSummaryPrice = ({ curationPackages }: Props) => {
  const isMobile = useMediaQuery({ maxWidth: 768 })

  const quotationData = curationPackages.map(
    (cp: CurationPackage, index: number) => ({
      key: cp.id,
      no: index + 1,
      item: cp.title,
      description: cp.description || '상세 설명',
      quantity: cp.amount,
      deposit: cp.deposit,
      balance: cp.balance,
    }),
  )

  const columns = [
    {
      title: 'NO.',
      dataIndex: 'no',
      key: 'no',
      align: 'center' as const,
      render: (no: number) => <Text css={TableTextCSS}>{no}</Text>,
    },
    {
      title: 'TOUR ITEM',
      dataIndex: 'item',
      key: 'item',
      width: 100,
      align: 'center' as const,
      render: (item: string) => <Text css={TableTextCSS}>{item}</Text>,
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
      title: 'QUANTITY',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
      align: 'center' as const,
      render: (quantity: number) => <Text css={TableTextCSS}>{quantity}</Text>,
    },
    {
      title: 'BALANCE',
      dataIndex: 'balance',
      key: 'balance',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (balance: number) => (
        <Text>{balance?.toLocaleString()} 페소</Text>
      ),
    },
    {
      title: 'DEPOSIT',
      dataIndex: 'deposit',
      key: 'deposit',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (deposit: number) => <Text>{deposit.toLocaleString()} 원</Text>,
    },
  ]

  return (
    <div css={QuotationContentCSS}>
      <Text css={IntroTextCSS}>아래와 같이 견적합니다.</Text>

      <Table
        columns={columns}
        dataSource={quotationData}
        pagination={false}
        size="small"
        css={QuotationTableCSS}
        bordered
      />
    </div>
  )
}

export default PackageDetailSummaryPrice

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
