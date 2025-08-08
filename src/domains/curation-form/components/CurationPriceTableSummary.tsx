import { Flex, Divider, Typography } from 'antd'
import { formatNumber } from '@/utils/formatNumber'
import { css } from '@emotion/react'
import { CurationPackage } from '@/types/curationPackage'
import { THEME } from '@/styles/colors'

const { Title } = Typography

interface Props {
  curationPackages: CurationPackage[]
}

const CurationPriceTableSummary = ({ curationPackages }: Props) => {
  return (
    <>
      <Title level={5} style={{ marginBottom: 16 }}>
        총 금액
      </Title>
      <Flex justify="flex-end" align="center" css={WrapperCSS}>
        <div style={{ fontSize: 16, fontWeight: 600 }}>
          총 예약금:{' '}
          <span style={{ color: THEME.curation.primary, fontSize: 18 }}>
            ₩
            {formatNumber(
              curationPackages.reduce((acc, curr) => acc + curr.deposit, 0),
            )}
          </span>
        </div>
        <Divider type="vertical" style={{ height: 40, margin: '0 20px' }} />
        <div style={{ fontSize: 16, fontWeight: 600 }}>
          총 잔금:{' '}
          <span style={{ color: THEME.curation.primary, fontSize: 18 }}>
            ₩
            {formatNumber(
              curationPackages.reduce((acc, curr) => acc + curr.balance, 0),
            )}
          </span>
        </div>
      </Flex>
    </>
  )
}

export default CurationPriceTableSummary

const WrapperCSS = css`
  padding: 16px 20px;
  background: ${THEME.curation.background};
  border-radius: 8px;
  border: 1px solid ${THEME.curation.border};
`
