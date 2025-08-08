import { Card, Tag } from 'antd'
import Image from 'next/image'
import { Coupon } from '@/types/coupon'
import { Button } from 'antd'
import { useRouter } from 'next/router'
import { css } from '@emotion/react'

interface Props {
  pkg: Package
  coupons: Coupon[]
  curationId: string
}

const CurationDetailCard = ({ pkg, coupons, curationId }: Props) => {
  const router = useRouter()

  return (
    <Card key={pkg.id} css={CardCSS}>
      <div css={CardContentCSS}>
        {/* 이미지 */}
        <div css={ImageWrapperCSS}>
          {pkg.thumbnailUrl ? (
            <Image
              src={pkg.thumbnailUrl}
              alt={pkg.title}
              width={200}
              height={200}
              css={ImageCSS}
            />
          ) : (
            <div css={ImagePlaceholderCSS} />
          )}
        </div>
        {/* 정보 */}
        <div css={InfoWrapperCSS}>
          <div>
            <div css={TagContainerCSS}>
              <Tag color="blue" style={{ fontWeight: 600 }}>
                {pkg.categorys?.join(', ') || '카테고리 없음'}
              </Tag>
              <Tag color="green" style={{ fontWeight: 600 }}>
                {pkg.regions?.join(', ') || '지역 없음'}
              </Tag>
              <span css={DurationCSS}>{pkg.duration}박</span>
            </div>
            <div css={TitleCSS}>{pkg.title}</div>
            <div css={PriceCSS}>
              <span css={PriceTextCSS}>가격 문의</span>
            </div>
            <div css={DescriptionCSS}>{pkg.description}</div>
            {pkg.recommendReason && (
              <div css={RecommendReasonCSS}>💡 {pkg.recommendReason}</div>
            )}
            {(() => {
              let couponIds: string[] = []
              const couponIdsValue = pkg.couponIds as
                | string
                | string[]
                | undefined

              if (typeof couponIdsValue === 'string') {
                try {
                  couponIds = JSON.parse(couponIdsValue)
                } catch {
                  couponIds = couponIdsValue
                    .split(',')
                    .map((id: string) => id.trim())
                }
              } else if (Array.isArray(couponIdsValue)) {
                couponIds = couponIdsValue
              }

              return couponIds.length > 0 ? (
                <>
                  <div css={CouponTitleCSS}>적용된 쿠폰</div>
                  <div css={CouponContainerCSS}>
                    {couponIds.map((couponId: string) => {
                      const coupon = coupons.find((c) => c.id === couponId)
                      const couponTitle = coupon
                        ? coupon.title
                        : `쿠폰 ${couponId}`
                      return (
                        <Tag key={couponId} color="orange" css={CouponTagCSS}>
                          {couponTitle}
                        </Tag>
                      )
                    })}
                  </div>
                </>
              ) : null
            })()}
          </div>
          <div css={ButtonContainerCSS}>
            <Button
              type="primary"
              onClick={() =>
                router.push(`/package/${pkg.id}?curationId=${curationId}`)
              }
              css={ButtonCSS}
            >
              자세히 보기
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default CurationDetailCard

// ===== CSS =====
const CardCSS = css`
  border-radius: 16px;
  background: #fff;
  padding: 0;
`

const CardContentCSS = css`
  display: flex;
  flex-direction: row;
  align-items: stretch;
`

const ImageWrapperCSS = css`
  flex: 0 0 320px;
  aspect-ratio: 4/3;
  overflow: hidden;
`

const ImagePlaceholderCSS = css`
  width: 100%;
  height: 100%;
  aspect-ratio: 4/3;
`

const ImageCSS = css`
  width: 100%;
  height: auto;
  aspect-ratio: 4/3;
  object-fit: cover;
  border-radius: 16px;
  display: block;
`

const InfoWrapperCSS = css`
  flex: 1;
  padding: 24px 32px 24px 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

const TagContainerCSS = css`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
`

const DurationCSS = css`
  color: #888;
  font-size: 15px;
`

const TitleCSS = css`
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 4px;
`

const PriceCSS = css`
  color: #1976d2;
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 8px;
`

const PriceTextCSS = css`
  color: #888;
  font-weight: 400;
  font-size: 14px;
`

const DescriptionCSS = css`
  color: #444;
  font-size: 15px;
  margin-bottom: 8px;
`

const RecommendReasonCSS = css`
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
  font-style: italic;
`

const CouponTitleCSS = css`
  color: #222;
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 4px;
`

const CouponContainerCSS = css`
  color: #555;
  font-size: 14px;
  margin-bottom: 8px;
`

const CouponTagCSS = css`
  margin-bottom: 4px;
  margin-right: 4px;
`

const ButtonContainerCSS = css`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
`

const ButtonCSS = css`
  font-weight: 600;
`
