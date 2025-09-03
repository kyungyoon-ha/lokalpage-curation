import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { Typography, Table, Divider } from 'antd'
import { css } from '@emotion/react'
import { CurationPackage } from '@/types/curationPackage'
import { fetchGetCurationPackage } from '@/lib/curationPackage'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import PackageDetailSummaryLayout from '@/domains/package-detail/components/PackageDetailSummaryLayout'
import PackageDetailSummaryInfo from '@/domains/package-detail/components/PackageDetailSummaryInfo'
import PackageDetailSummaryAccount from '@/domains/package-detail/components/PackageDetailSummaryAccount'
import PackageDetailSummaryTotal from '@/domains/package-detail/components/PackageDetailSummaryTotal'

const { Text } = Typography

interface Props {
  curation: Curation
}

const PackageDetailSummary = ({ curation }: Props) => {
  const router = useRouter()
  const curationId = router.query.curationId as string
  const packageId = router.query.packageId as string

  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-curation-package', curationId, packageId],
    queryFn: () => fetchGetCurationPackage({ curationId, packageId }),
    enabled: !!curationId && !!packageId,
  })

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>

  const curationPackages = data?.data || []

  if (curationPackages.length === 0) {
    return null
  }

  // 총액 계산
  // const totalDeposit = curationPackages.reduce(
  //   (sum: number, cp: CurationPackage) => sum + cp.deposit,
  //   0,
  // )
  // const totalBalance = curationPackages.reduce(
  //   (sum: number, cp: CurationPackage) => sum + cp.balance,
  //   0,
  // )

  const quotationData = curationPackages.map((cp: CurationPackage) => ({
    key: cp.id,
    date: format(new Date(), 'yyyy. M. d', { locale: ko }),
    category: '투어',
    item: cp.title,
    description: cp.description || '상세 설명',
    unitCost: cp.deposit + cp.balance,
    quantity: cp.amount,
    total: (cp.deposit + cp.balance) * cp.amount,
  }))

  // 테이블 컬럼
  const columns = [
    {
      title: 'TOUR DATE',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      align: 'center' as const,
      render: (date: string) => <Text css={TableTextCSS}>{date}</Text>,
    },
    {
      title: 'TOUR ITEM',
      dataIndex: 'category',
      key: 'category',
      width: 100,
      align: 'center' as const,
      render: (category: string) => <Text css={TableTextCSS}>{category}</Text>,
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
      title: 'UNIT COST',
      dataIndex: 'unitCost',
      key: 'unitCost',
      width: 120,
      align: 'right' as const,
      render: (cost: number) => (
        <Text css={PriceTextCSS}>₩{cost.toLocaleString()}</Text>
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
      title: 'TOTAL',
      dataIndex: 'total',
      key: 'total',
      width: 140,
      align: 'right' as const,
      render: (total: number) => (
        <Text css={TotalPriceTextCSS}>₩{total.toLocaleString()}</Text>
      ),
    },
  ]

  const grandTotal = quotationData.reduce((sum, item) => sum + item.total, 0)

  return (
    <PackageDetailSummaryLayout>
      <PackageDetailSummaryInfo curation={curation} />
      <Divider css={MainDividerCSS} />

      <div css={QuotationContentCSS}>
        <Text css={IntroTextCSS}>아래와 같이 견적합니다.</Text>

        <Table
          columns={columns}
          dataSource={quotationData}
          pagination={false}
          size="middle"
          css={QuotationTableCSS}
          bordered
        />
      </div>

      <Divider css={MainDividerCSS} />
      <PackageDetailSummaryTotal grandTotal={grandTotal} />
      <Divider css={MainDividerCSS} />
      <PackageDetailSummaryAccount />
    </PackageDetailSummaryLayout>
  )
}

export default PackageDetailSummary

const MainDividerCSS = css`
  margin: 30px 0;
  border-color: #d9d9d9;
`

const QuotationContentCSS = css`
  margin-bottom: 30px;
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

const TableTextCSS = css`
  font-size: 14px;
  color: #333;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`

const PriceTextCSS = css`
  font-weight: 600;
  color: #1890ff;
  font-size: 14px;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`

const TotalPriceTextCSS = css`
  font-weight: 700;
  color: #1890ff;
  font-size: 14px;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`
