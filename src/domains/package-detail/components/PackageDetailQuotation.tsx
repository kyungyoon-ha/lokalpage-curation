import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { Card, Typography, Divider, Tag } from 'antd'
import { css } from '@emotion/react'
import { CurationPackage } from '../../../types/curationPackage'
import { Coupon } from '../../../types/coupon'

const { Title, Text } = Typography

interface Props {
  coupons: Coupon[] | null
}

const PackageDetailQuotation = ({ coupons }: Props) => {
  const router = useRouter()
  const { curationId, id } = router.query

  const { data, isLoading, isError } = useQuery({
    queryKey: ['curation-packages', curationId, id],
    queryFn: () =>
      fetch(
        `http://localhost:3000/api/curation-packages?curationId=${curationId}&packageId=${id}`,
      ).then((res) => res.json()),
    enabled: !!curationId && !!id,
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

  return (
    <Card css={QuotationCardCSS}>
      <div css={HeaderCSS}>
        <Title level={3} css={TitleCSS}>
          📋 견적서
        </Title>
        <Tag color="blue" css={DateTagCSS}>
          {new Date().toLocaleDateString('ko-KR')}
        </Tag>
      </div>

      <Divider css={DividerCSS} />

      {/* 패키지 목록 */}
      <div css={PackageListCSS}>
        <Title level={4} css={SectionTitleCSS}>
          📦 패키지 구성
        </Title>
        {curationPackages.map((cp: CurationPackage, index: number) => (
          <div key={cp.id} css={PackageItemCSS}>
            <div css={PackageLeftCSS}>
              <div css={PackageNumberCSS}>#{index + 1}</div>
              <div css={PackageContentCSS}>
                <div css={PackageHeaderCSS}>
                  <Text css={PackageTitleCSS}>{cp.title}</Text>
                  <Text css={PackageAmountCSS}>x{cp.amount}</Text>
                </div>
                <div css={PackageDetailsCSS}>
                  <div css={PriceCardCSS}>
                    <div css={PriceIconCSS}>💳</div>
                    <div css={PriceInfoCSS}>
                      <Text css={PriceLabelCSS}>예약금</Text>
                      <Text css={PriceValueCSS}>
                        ₩{cp.deposit.toLocaleString()}
                      </Text>
                    </div>
                  </div>
                  <div css={PriceCardCSS}>
                    <div css={PriceIconCSS}>💰</div>
                    <div css={PriceInfoCSS}>
                      <Text css={PriceLabelCSS}>잔금</Text>
                      <Text css={PriceValueCSS}>
                        ₩{cp.balance.toLocaleString()}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Divider css={DividerCSS} />

      {/* 쿠폰 적용 */}
      {coupons && coupons.length > 0 && (
        <div css={CouponSectionCSS}>
          <Title level={4} css={SectionTitleCSS}>
            🎫 쿠폰 적용
          </Title>
          <div css={CouponListCSS}>
            {coupons.map((coupon) => (
              <div key={coupon.id} css={CouponItemCSS}>
                <div css={CouponInfoCSS}>
                  <Text css={CouponTitleCSS}>{coupon.title}</Text>
                  <Text css={CouponDescriptionCSS}>{coupon.description}</Text>
                </div>
                <div css={CouponDiscountCSS}>
                  <Text css={CouponDiscountTextCSS}>
                    -₩{coupon.balance.toLocaleString()}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Divider css={DividerCSS} />

      {/* 총액 요약 */}
      <div css={SummaryCSS}>
        <Title level={4} css={SectionTitleCSS}>
          💰 총액 요약
        </Title>
        <div css={SummaryCardsCSS}>
          <div css={SummaryCardCSS}>
            <div css={SummaryIconCSS}>💳</div>
            <div css={SummaryContentCSS}>
              <Text css={SummaryLabelCSS}>총 예약금</Text>
              <div css={PriceRowCSS}>
                <Text css={SummaryOriginalPriceCSS}>
                  ₩{totalDeposit.toLocaleString()}
                </Text>
                {coupons && coupons.length > 0 && (
                  <Text css={SummaryFinalPriceCSS}>
                    ₩{finalDeposit.toLocaleString()}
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
                  ₩{totalBalance.toLocaleString()}
                </Text>
                {coupons && coupons.length > 0 && (
                  <Text css={SummaryFinalPriceCSS}>
                    ₩{finalBalance.toLocaleString()}
                  </Text>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider css={DividerCSS} />
    </Card>
  )
}

export default PackageDetailQuotation

const QuotationCardCSS = css`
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

const DateTagCSS = css`
  font-size: 12px;
  padding: 4px 8px;
`

const DividerCSS = css`
  margin: 16px 0;
  border-color: #f0f0f0;
`

const PackageListCSS = css`
  margin-bottom: 16px;
`

const SectionTitleCSS = css`
  margin-bottom: 16px !important;
  color: #333;
  font-weight: 600;
`

const PackageItemCSS = css`
  background: white;
  border-radius: 16px;
  margin-bottom: 16px;
  border: 1px solid #e1e8ed;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`

const PackageLeftCSS = css`
  display: flex;
  align-items: flex-start;
  padding: 20px;
  gap: 16px;
`

const PackageNumberCSS = css`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
`

const PackageContentCSS = css`
  flex: 1;
`

const PackageHeaderCSS = css`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`

const PackageTitleCSS = css`
  font-weight: 700;
  color: #1a202c;
  font-size: 18px;
  margin: 0;
`

const PackageAmountCSS = css`
  font-weight: 600;
  color: #667eea;
  font-size: 16px;
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #90caf9;
`

const PackageDetailsCSS = css`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`

const PriceCardCSS = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  min-width: 160px;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%);
    transform: translateY(-1px);
  }
`

const PriceIconCSS = css`
  font-size: 20px;
  flex-shrink: 0;
`

const PriceInfoCSS = css`
  flex: 1;
`

const PriceLabelCSS = css`
  display: block;
  font-size: 11px;
  color: #718096;
  margin-bottom: 4px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const PriceValueCSS = css`
  display: block;
  font-weight: 800;
  color: #2d3748;
  font-size: 16px;
`

const SummaryCSS = css`
  margin-bottom: 24px;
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
`

const SummaryIconCSS = css`
  font-size: 24px;
  flex-shrink: 0;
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
`

const SummaryFinalPriceCSS = css`
  display: block;
  font-size: 20px;
  font-weight: 800;
  color: #38a169;
`

const CouponSectionCSS = css`
  margin-bottom: 24px;
`

const CouponListCSS = css`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const CouponItemCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, #fff5f5 0%, #fed7d7 100%);
  border-radius: 12px;
  border: 1px solid #feb2b2;
  box-shadow: 0 2px 8px rgba(245, 101, 101, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(245, 101, 101, 0.15);
  }
`

const CouponInfoCSS = css`
  flex: 1;
`

const CouponTitleCSS = css`
  display: block;
  font-weight: 600;
  color: #c53030;
  font-size: 16px;
  margin-bottom: 4px;
`

const CouponDescriptionCSS = css`
  display: block;
  font-size: 12px;
  color: #e53e3e;
  opacity: 0.8;
`

const CouponDiscountCSS = css`
  text-align: right;
`

const CouponDiscountTextCSS = css`
  font-weight: 700;
  color: #c53030;
  font-size: 18px;
`
