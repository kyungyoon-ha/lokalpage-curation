import { Card, Tag } from 'antd'
import Image from 'next/image'
import { Button } from 'antd'
import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { CurationPackage } from '@/types/curationPackage'
import { Package } from '@/types/package'
import { useQuery } from '@tanstack/react-query'
import { fetchListCoupon } from '@/lib/coupon'
import LoadingFullPage from '@/components/LoadingFullPage'
import formatCategory from '@/utils/formatCategory'
import formatRegion from '@/utils/formatRegion'
import ReactMarkdown from 'react-markdown'

interface Props {
  pkg: Package
  curationId: string
  curationPackages: CurationPackage[]
}

const CurationDetailCard = ({ pkg, curationId, curationPackages }: Props) => {
  const router = useRouter()

  const { data, isLoading } = useQuery({
    queryKey: ['list-coupon', pkg.couponIds],
    queryFn: () => fetchListCoupon({ couponIds: pkg.couponIds }),
    enabled: pkg.couponIds.length > 0,
  })
  const coupons = data?.data || []
  if (isLoading) return <LoadingFullPage />

  let totalDeposit = curationPackages.reduce(
    (acc, cur) => acc + cur.deposit * cur.amount,
    0,
  )
  let totalBalance = curationPackages.reduce(
    (acc, cur) => acc + cur.balance * cur.amount,
    0,
  )

  coupons.forEach((coupon) => {
    totalDeposit -= coupon.deposit
    totalBalance -= coupon.balance
  })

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
              unoptimized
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
                {pkg.categorys
                  .map((ctg) => formatCategory(ctg).label)
                  .join(', ')}
              </Tag>
              <Tag color="green" style={{ fontWeight: 600 }}>
                {pkg.regions
                  .map((region) => formatRegion(region).label)
                  .join(', ')}
              </Tag>
              <span css={DurationCSS}>{pkg.duration}박</span>
            </div>
            <div css={TitleCSS}>{pkg.title}</div>
            {/* 가격 정보 */}

            <div css={PriceContainerCSS}>
              <div css={PriceRowCSS}>
                <span css={PriceLabelCSS}>총 예약금:</span>
                <span css={PriceValueCSS}>
                  ₩{totalDeposit?.toLocaleString()}
                </span>
              </div>
              <div css={PriceRowCSS}>
                <span css={PriceLabelCSS}>총 잔금:</span>
                <span css={PriceValueCSS}>
                  ₱{totalBalance?.toLocaleString()}
                </span>
              </div>
            </div>

            <div css={DescriptionCSS}>{pkg.description}</div>
            {pkg.recommendReason && (
              <div
                style={{
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: '14px',
                  lineHeight: '1.6',
                  maxHeight: '100px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: 'vertical',
                  color: '#888',
                }}
              >
                <style
                  dangerouslySetInnerHTML={{
                    __html: `
                    .markdown-content ul, .markdown-content ol { padding-left: 20px; margin: 8px 0; }
                    .markdown-content ul ul, .markdown-content ol ol, .markdown-content ul ol, .markdown-content ol ul { padding-left: 20px; margin: 4px 0; }
                    .markdown-content li { margin: 4px 0; }
                    .markdown-content h1, .markdown-content h2, .markdown-content h3, .markdown-content h4, .markdown-content h5, .markdown-content h6 { margin: 16px 0 8px 0; }
                    .markdown-content p { margin: 8px 0; }
                    .markdown-content strong { font-weight: 600; }
                    .markdown-content em { font-style: italic; }
                    .markdown-content code { background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-family: 'Monaco', 'Menlo', monospace; }
                  `,
                  }}
                />
                <div className="markdown-content">
                  <ReactMarkdown>{pkg.recommendReason}</ReactMarkdown>
                </div>
              </div>
              // <div css={RecommendReasonCSS}>💡 {pkg.recommendReason}</div>
            )}

            {coupons?.length > 0 && (
              <>
                <div css={CouponTitleCSS}>적용된 쿠폰</div>
                <div css={CouponContainerCSS}>
                  {coupons.map((coupon) => (
                    <Tag key={coupon.id} color="orange" css={CouponTagCSS}>
                      {coupon.title}
                    </Tag>
                  ))}
                </div>
              </>
            )}
          </div>

          <div css={ButtonContainerCSS}>
            <Button
              type="primary"
              onClick={() => router.push(`/curation/${curationId}/${pkg.id}`)}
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
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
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
  object-position: bottom;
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

const DescriptionCSS = css`
  color: #444;
  font-size: 15px;
  margin-bottom: 8px;
  font-weight: 600;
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

const PriceContainerCSS = css`
  margin-bottom: 16px;
  padding: 8px 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
`

const PriceRowCSS = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`

const PriceLabelCSS = css`
  color: #666;
  font-size: 14px;
  font-weight: 500;
`

const PriceValueCSS = css`
  color: #1976d2;
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
`
