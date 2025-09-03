import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { css } from '@emotion/react'
import { Typography } from 'antd'

const { Title, Text } = Typography

interface Props {
  curation: Curation
}

const PackageDetailSummaryInfo = ({ curation }: Props) => {
  return (
    <div css={QuotationInfoCSS}>
      <div css={LeftInfoCSS}>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>견적번호:</Text>
          <Text css={InfoValueCSS}>
            LP-
            {curation.id.includes('_')
              ? curation.id.split('_')[1]
              : curation.id}
          </Text>
        </div>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>견적일자:</Text>
          <Text css={InfoValueCSS}>
            {format(new Date(curation.createdAt), 'yyyy년 M월 d일', {
              locale: ko,
            })}
          </Text>
        </div>
        <div css={InfoRowCSS}>
          <Text css={InfoLabelCSS}>수신인:</Text>
          <Text css={InfoValueCSS}>{curation.customerName}님</Text>
        </div>
      </div>

      <div css={RightInfoCSS}>
        <div css={SupplierInfoCSS}>
          <Title level={5} css={SupplierTitleCSS}>
            공급자
          </Title>
          <div css={InfoRowCSS}>
            <Text css={InfoLabelCSS}>사업자등록번호:</Text>
            <Text css={InfoValueCSS}>317-87-03304</Text>
          </div>
          <div css={InfoRowCSS}>
            <Text css={InfoLabelCSS}>상호:</Text>
            <Text css={InfoValueCSS}>주식회사 로컬페이지</Text>
          </div>
          <div css={InfoRowCSS}>
            <Text css={InfoLabelCSS}>성명:</Text>
            <Text css={InfoValueCSS}>임하영</Text>
          </div>
          <div css={InfoRowCSS}>
            <Text css={InfoLabelCSS}>연락처:</Text>
            <Text css={InfoValueCSS}>010-6683-2543</Text>
          </div>
          <div css={InfoRowCSS}>
            <Text css={InfoLabelCSS}>사업장주소:</Text>
            <Text css={InfoValueCSS}>
              경기 성남시 분당구 판교로255번길 9-22 판교 우림 W-CITY 405호
              주식회사 로컬페이지
            </Text>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PackageDetailSummaryInfo

const QuotationInfoCSS = css`
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`

const LeftInfoCSS = css`
  flex: 1;
`

const RightInfoCSS = css`
  flex: 1;
  display: flex;
  justify-content: flex-end;
`

const SupplierInfoCSS = css`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  min-width: 300px;

  @media (max-width: 768px) {
    min-width: 100%;
  }
`

const SupplierTitleCSS = css`
  margin-bottom: 15px !important;
  color: #333;
  font-weight: 600;
  text-align: center;
`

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
