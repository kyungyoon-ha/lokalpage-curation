import { ArrowLeftOutlined, PrinterOutlined } from '@ant-design/icons'
import { css } from '@emotion/react'
import { Button, Card, Typography } from 'antd'
import { useRouter } from 'next/router'

const { Title } = Typography

interface Props {
  children: React.ReactNode
}

const PackageDetailSummaryLayout = ({ children }: Props) => {
  const router = useRouter()

  return (
    <div css={ContainerCSS}>
      <div css={HeaderActionsCSS}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => router.back()}
          css={BackButtonCSS}
        >
          뒤로가기
        </Button>
        <Button
          icon={<PrinterOutlined />}
          onClick={() => window.print()}
          css={PrintButtonCSS}
        >
          인쇄
        </Button>
      </div>
      <Card css={QuotationCardCSS}>
        <div css={QuotationHeaderCSS}>
          <Title level={1} css={QuotationTitleCSS}>
            견적서
          </Title>
        </div>
        {children}
      </Card>
    </div>
  )
}

export default PackageDetailSummaryLayout

const ContainerCSS = css`
  max-width: 1000px;
  margin: 80px auto 100px;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`

const HeaderActionsCSS = css`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
`

const BackButtonCSS = css`
  background: #1890ff;
  border-color: #1890ff;
  color: white;

  &:hover {
    background: #40a9ff;
    border-color: #40a9ff;
  }
`

const PrintButtonCSS = css`
  background: #52c41a;
  border-color: #52c41a;
  color: white;

  &:hover {
    background: #73d13d;
    border-color: #73d13d;
  }
`

const QuotationCardCSS = css`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: none;
  padding: 40px;

  @media (max-width: 768px) {
    padding: 20px;
  }
`

const QuotationHeaderCSS = css`
  text-align: center;
  margin-bottom: 40px;
  background: #ff6b35;
  color: white;
  padding: 20px;
  border-radius: 8px;
  margin: -40px -40px 40px -40px;

  @media (max-width: 768px) {
    margin: -20px -20px 30px -20px;
    padding: 15px;
  }
`

const QuotationTitleCSS = css`
  color: white !important;
  font-size: 36px !important;
  font-weight: 700 !important;
  margin: 0 !important;

  @media (max-width: 768px) {
    font-size: 28px !important;
  }
`
