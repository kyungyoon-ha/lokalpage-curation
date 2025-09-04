import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { Card, Typography, Table, Tag, Divider } from 'antd'
import { css } from '@emotion/react'
import { useMediaQuery } from 'react-responsive'
import { Coupon } from '@/types/coupon'
import { CurationPackage } from '@/types/curationPackage'
import { fetchGetCurationPackage } from '@/lib/curationPackage'

const { Title, Text } = Typography

interface Props {
  coupons: Coupon[]
}

const PackageDetailQuotation = ({ coupons }: Props) => {
  const router = useRouter()
  const curationId = router.query.curationId as string
  const packageId = router.query.packageId as string
  const isMobile = useMediaQuery({ maxWidth: 768 })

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
  const totalDeposit = curationPackages.reduce(
    (sum: number, cp: CurationPackage) => sum + cp.deposit,
    0,
  )
  const totalBalance = curationPackages.reduce(
    (sum: number, cp: CurationPackage) => sum + cp.balance,
    0,
  )

  // 할인 적용된 총액
  const finalDeposit =
    totalDeposit -
    (coupons ? coupons.reduce((sum, coupon) => sum + coupon.deposit, 0) : 0)
  const finalBalance =
    totalBalance -
    (coupons ? coupons.reduce((sum, coupon) => sum + coupon.balance, 0) : 0)

  // 패키지 테이블 데이터
  const packageData = curationPackages.map(
    (cp: CurationPackage, index: number) => ({
      key: cp.id,
      no: index + 1,
      title: cp.title,
      amount: `${cp.amount}개`,
      deposit: cp.deposit,
      balance: cp.balance,
    }),
  )

  // 쿠폰 테이블 데이터
  const couponData =
    coupons?.map((coupon, index) => ({
      key: coupon.id,
      no: index + 1,
      title: coupon.title,
      description: coupon.description,
      depositDiscount: coupon.deposit,
      balanceDiscount: coupon.balance,
    })) || []

  // 패키지 테이블 컬럼
  const packageColumns = [
    {
      title: 'No.',
      dataIndex: 'no',
      key: 'no',
      width: isMobile ? 40 : 60,
      render: (no: number) => (
        <Tag color="blue" css={NoTagCSS}>
          #{no}
        </Tag>
      ),
    },
    {
      title: '상품명',
      dataIndex: 'title',
      key: 'title',
      render: (title: string) => <Text css={TitleTextCSS}>{title}</Text>,
    },
    {
      title: '상세 내역',
      dataIndex: 'description',
      key: 'description',
      render: (description: string) => (
        <Text css={DescriptionTextCSS}>{description}</Text>
      ),
    },
    {
      title: '선택 개수',
      dataIndex: 'amount',
      key: 'amount',
      width: isMobile ? 80 : 100,
      align: 'center' as const,
      render: (amount: string) => <span>{amount}</span>,
    },
    {
      title: '예약금',
      dataIndex: 'deposit',
      key: 'deposit',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (deposit: number) => (
        <Text css={PriceTextCSS}>₩{deposit.toLocaleString()}</Text>
      ),
    },
    {
      title: '잔금',
      dataIndex: 'balance',
      key: 'balance',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (balance: number) => (
        <Text css={PriceTextCSS}>₱{balance.toLocaleString()}</Text>
      ),
    },
  ]

  // 쿠폰 테이블 컬럼
  const couponColumns = [
    {
      title: 'No.',
      dataIndex: 'no',
      key: 'no',
      width: isMobile ? 40 : 60,
      render: (no: number) => (
        <Tag color="red" css={NoTagCSS}>
          #{no}
        </Tag>
      ),
    },
    {
      title: '쿠폰명',
      dataIndex: 'title',
      key: 'title',
      render: (title: string) => <Text css={TitleTextCSS}>{title}</Text>,
    },
    {
      title: '설명',
      dataIndex: 'description',
      key: 'description',
      render: (description: string) => (
        <Text css={DescriptionTextCSS}>{description}</Text>
      ),
    },
    {
      title: '예약금 할인',
      dataIndex: 'depositDiscount',
      key: 'depositDiscount',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (discount: number) => (
        <Text css={DiscountTextCSS}>-₩{discount.toLocaleString()}</Text>
      ),
    },
    {
      title: '잔금 할인',
      dataIndex: 'balanceDiscount',
      key: 'balanceDiscount',
      width: isMobile ? 90 : 120,
      align: 'right' as const,
      render: (discount: number) => (
        <Text css={DiscountTextCSS}>-₱{discount.toLocaleString()}</Text>
      ),
    },
  ]

  return (
    <Card css={QuotationCardCSS} id="quotation">
      <div css={HeaderCSS}>
        <Title level={3} css={TitleCSS}>
          📋 견적서
        </Title>
      </div>

      <Divider css={DividerCSS} />

      {/* 패키지 구성 테이블 */}
      <div css={SectionCSS}>
        <Title level={5} css={SectionTitleCSS}>
          패키지 구성
        </Title>
        <Table
          columns={packageColumns}
          dataSource={packageData}
          pagination={false}
          size="small"
          css={TableCSS}
        />
      </div>

      {/* 쿠폰 적용 테이블 */}
      {coupons && coupons.length > 0 && (
        <>
          <Divider css={DividerCSS} />
          <div css={SectionCSS}>
            <Title level={5} css={SectionTitleCSS}>
              쿠폰 적용
            </Title>
            <Table
              columns={couponColumns}
              dataSource={couponData}
              pagination={false}
              size="small"
              css={TableCSS}
            />
          </div>
        </>
      )}

      <Divider css={DividerCSS} />

      {/* 총액 요약 */}
      <div css={SectionCSS}>
        <Title level={5} css={SectionTitleCSS}>
          총액 요약
        </Title>
        <div css={SummaryCardsCSS}>
          <div css={SummaryCardCSS}>
            <div css={SummaryIconCSS}>💳</div>
            <div css={SummaryContentCSS}>
              <Text css={SummaryLabelCSS}>총 예약금</Text>
              <div css={PriceRowCSS}>
                <Text css={SummaryOriginalPriceCSS}>
                  ₩{totalDeposit?.toLocaleString()}
                </Text>
                {coupons && coupons.length > 0 && (
                  <Text css={SummaryFinalPriceCSS}>
                    ₩{finalDeposit?.toLocaleString()}
                  </Text>
                )}
              </div>
            </div>
          </div>
          <div css={SummaryCardCSS}>
            <div css={SummaryIconCSS}>💰</div>
            <div css={SummaryContentCSS}>
              <Text css={SummaryLabelCSS}>총 잔금</Text>
              <div css={PriceRowCSS}>
                <Text css={SummaryOriginalPriceCSS}>
                  ₱{totalBalance?.toLocaleString()}
                </Text>
                {coupons && coupons.length > 0 && (
                  <Text css={SummaryFinalPriceCSS}>
                    ₱{finalBalance?.toLocaleString()}
                  </Text>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default PackageDetailQuotation

const QuotationCardCSS = css`
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
`

const HeaderCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

const TitleCSS = css`
  margin: 0 !important;
  color: #1890ff;
  font-weight: 600;
`

const DividerCSS = css`
  margin: 16px 0;
  border-color: #f0f0f0;
`

const SectionCSS = css`
  margin-bottom: 16px;
`

const SectionTitleCSS = css`
  margin-bottom: 16px !important;
  color: #333;
  font-weight: 600;
`

const TableCSS = css`
  .ant-table-thead > tr > th {
    background: #fafafa;
    font-weight: 600;
    color: #333;
    border-bottom: 2px solid #e8e8e8;
  }

  .ant-table-tbody > tr > td {
    border-bottom: 1px solid #f0f0f0;
  }

  .ant-table-tbody > tr:hover > td {
    background: #f5f5f5;
  }

  @media (max-width: 768px) {
    .ant-table {
      font-size: 12px;
    }

    .ant-table-thead > tr > th {
      padding: 8px 4px;
      font-size: 11px;
    }

    .ant-table-tbody > tr > td {
      padding: 8px 4px;
    }
  }
`

const NoTagCSS = css`
  font-weight: 600;
  border-radius: 4px;
`

const TitleTextCSS = css`
  font-weight: 600;
  color: #333;
`

const DescriptionTextCSS = css`
  color: #666;
  font-size: 12px;
`

const PriceTextCSS = css`
  font-weight: 700;
  color: #1890ff;
`

const DiscountTextCSS = css`
  font-weight: 700;
  color: #e53e3e;
`

const SummaryCardsCSS = css`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
`

const SummaryCardCSS = css`
  flex: 1;
  min-width: 200px;
  background: white;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #e1e8ed;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(0, 0, 0, 0.12);
  }

  @media (max-width: 768px) {
    min-width: 100%;
    padding: 16px;
    gap: 12px;
  }
`

const SummaryIconCSS = css`
  font-size: 24px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`

const SummaryContentCSS = css`
  flex: 1;
`

const SummaryLabelCSS = css`
  display: block;
  font-size: 12px;
  color: #718096;
  margin-bottom: 6px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`

const PriceRowCSS = css`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const SummaryOriginalPriceCSS = css`
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #718096;
  text-decoration: line-through;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`

const SummaryFinalPriceCSS = css`
  display: block;
  font-size: 20px;
  font-weight: 800;
  color: #38a169;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`
