import { Card, Typography, Tag } from 'antd'
import { css } from '@emotion/react'
import { mapCouponCategory } from '@/utils/formatCouponCategory'
import { Coupon } from '../../../types/coupon'

const { Title, Text } = Typography

interface Props {
  coupons: Coupon[] | null
}

const PackageDetailCoupon = ({ coupons }: Props) => {
  const getCouponColor = (index: number) => {
    const colors = [
      { bg: '#FF6B6B', text: '#fff' },
      { bg: '#4ECDC4', text: '#fff' },
      { bg: '#45B7D1', text: '#fff' },
      { bg: '#96CEB4', text: '#fff' },
      { bg: '#FFEAA7', text: '#2D3436' },
      { bg: '#DDA0DD', text: '#fff' },
      { bg: '#98D8C8', text: '#fff' },
      { bg: '#F7DC6F', text: '#2D3436' },
    ]
    return colors[index % colors.length]
  }

  if (!coupons?.length) return

  return (
    <Card
      id="coupon"
      bordered
      style={{
        width: '100%',
        borderRadius: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}
    >
      <Title level={4} style={{ marginBottom: 24, color: '#1a1a1a' }}>
        ✅ 적용된 쿠폰
      </Title>

      <div css={CouponContainerCSS}>
        {coupons.map(
          (
            coupon: {
              id: string
              title: string
              description: string
              deposit: number
              balance: number
              category: string
            },
            index: number,
          ) => {
            const color = getCouponColor(index)
            return (
              <div
                key={coupon.id}
                css={CouponCSS}
                style={{ borderColor: color.bg }}
              >
                <div css={CouponLeftCSS} style={{ backgroundColor: color.bg }}>
                  <div css={CouponDiscountCSS}>
                    {coupon.deposit > 0 && coupon.balance > 0 ? (
                      // 둘 다 있는 경우
                      <>
                        <div css={DiscountItemCSS}>
                          <Text
                            css={DiscountAmountCSS}
                            style={{ color: color.text }}
                          >
                            ₩{coupon.deposit.toLocaleString()}
                          </Text>
                          <Text
                            css={DiscountTextCSS}
                            style={{ color: color.text }}
                          >
                            예약금 할인
                          </Text>
                        </div>
                        <div css={DiscountItemCSS}>
                          <Text
                            css={DiscountAmountCSS}
                            style={{ color: color.text }}
                          >
                            ₱{coupon.balance.toLocaleString()}
                          </Text>
                          <Text
                            css={DiscountTextCSS}
                            style={{ color: color.text }}
                          >
                            잔금 할인
                          </Text>
                        </div>
                      </>
                    ) : coupon.deposit > 0 ? (
                      // 예약금만 있는 경우
                      <div css={DiscountItemCSS}>
                        <Text
                          css={DiscountAmountCSS}
                          style={{ color: color.text }}
                        >
                          ₩{coupon.deposit.toLocaleString()}
                        </Text>
                        <Text
                          css={DiscountTextCSS}
                          style={{ color: color.text }}
                        >
                          예약금 할인
                        </Text>
                      </div>
                    ) : coupon.balance > 0 ? (
                      // 잔금만 있는 경우
                      <div css={DiscountItemCSS}>
                        <Text
                          css={DiscountAmountCSS}
                          style={{ color: color.text }}
                        >
                          ₱{coupon.balance.toLocaleString()}
                        </Text>
                        <Text
                          css={DiscountTextCSS}
                          style={{ color: color.text }}
                        >
                          잔금 할인
                        </Text>
                      </div>
                    ) : (
                      // 둘 다 없는 경우
                      <div css={DiscountItemCSS}>
                        <Text
                          css={DiscountAmountCSS}
                          style={{ color: color.text }}
                        >
                          ₩0
                        </Text>
                        <Text
                          css={DiscountTextCSS}
                          style={{ color: color.text }}
                        >
                          할인 없음
                        </Text>
                      </div>
                    )}
                  </div>
                </div>
                <div css={CouponRightCSS}>
                  <div css={CouponContentCSS}>
                    <Title level={5} css={CouponTitleCSS}>
                      {coupon.title}
                    </Title>
                    <Text css={CouponDescriptionCSS}>{coupon.description}</Text>
                    <Tag
                      css={CouponCategoryCSS}
                      style={{
                        backgroundColor: color.bg,
                        color: color.text,
                        borderColor: color.bg,
                      }}
                    >
                      {mapCouponCategory[coupon.category]}
                    </Tag>
                  </div>
                  <div css={CouponHoleCSS} />
                </div>
              </div>
            )
          },
        )}
      </div>
    </Card>
  )
}

export default PackageDetailCoupon

const CouponContainerCSS = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const CouponCSS = css`
  display: flex;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  position: relative;
  min-height: 100px;
  border: 2px solid #f0f0f0;
  background: white;
`

const CouponLeftCSS = css`
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 100px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    right: -6px;
    top: 50%;
    transform: translateY(-50%);
    width: 12px;
    height: 12px;
    background: #f8f9fa;
    border-radius: 50%;
    box-shadow: inset 0 0 0 2px #fff;
  }
`

const CouponDiscountCSS = css`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const DiscountItemCSS = css`
  text-align: center;
`

const DiscountAmountCSS = css`
  display: block;
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 4px;
`

const DiscountTextCSS = css`
  display: block;
  font-size: 12px;
  color: #666;
  font-weight: 500;
`

const CouponRightCSS = css`
  flex: 1;
  padding: 16px;
  position: relative;
`

const CouponContentCSS = css`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

const CouponTitleCSS = css`
  margin: 0 0 8px 0 !important;
  font-size: 16px !important;
  font-weight: 600 !important;
`

const CouponDescriptionCSS = css`
  color: #666;
  font-size: 14px;
  line-height: 1.4;
  margin-bottom: 12px;
`

const CouponCategoryCSS = css`
  align-self: flex-start;
  font-size: 11px;
  padding: 2px 8px;
`

const CouponHoleCSS = css`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: #f8f9fa;
  border-radius: 50%;
`
