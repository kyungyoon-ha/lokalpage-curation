import { Typography } from 'antd'
import { css } from '@emotion/react'

const { Title, Text } = Typography

const PackageDetailSummaryAccount = () => {
  return (
    <div css={AccountInfoCSS}>
      <Title level={5} css={AccountTitleCSS}>
        입금 계좌 정보
      </Title>
      <div css={AccountDetailsCSS}>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>은행:</Text>
          <Text css={InfoValueCSS}>기업은행</Text>
        </div>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>계좌번호:</Text>
          <Text css={InfoValueCSS}>990-031560-04-011</Text>
        </div>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>소유자:</Text>
          <Text css={InfoValueCSS}>(주) 로컬페이지</Text>
        </div>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>입금기한:</Text>
          <Text css={InfoValueCSS}>-</Text>
        </div>
      </div>
    </div>
  )
}

export default PackageDetailSummaryAccount

const InfoRowCSS = css`
  display: flex;
  margin-bottom: 8px;
  align-items: flex-start;
`

const InfoLabelCSS = css`
  font-weight: 600;
  color: #333;
  min-width: 120px;
  margin-right: 10px;

  @media (max-width: 768px) {
    min-width: 100px;
    font-size: 12px;
  }
`

const InfoValueCSS = css`
  color: #666;
  flex: 1;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`

const AccountInfoCSS = css`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
`

const AccountTitleCSS = css`
  margin-bottom: 15px !important;
  color: #333;
  font-weight: 600;
  text-align: center;
`

const AccountDetailsCSS = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`
