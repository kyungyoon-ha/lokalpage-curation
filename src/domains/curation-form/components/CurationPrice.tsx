import { Card, Select, Typography, Flex } from 'antd'
import { useState } from 'react'
import CurationPriceTable from './CurationPriceTable'

const { Title } = Typography

interface Props {
  curation: Curation
}

const CurationPrice = ({ curation }: Props) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    curation.packages[0]?.id || null,
  )

  const packages = curation.packages || []

  return (
    <Flex gap={24} vertical>
      <Card style={{ width: '100%' }}>
        <Title level={5} style={{ marginBottom: 8 }}>
          패키지 선택
        </Title>
        <Select
          value={selectedPackageId}
          onChange={(value) => setSelectedPackageId(value)}
          style={{ width: '100%' }}
          options={packages.map((pkg) => ({
            label: pkg.title,
            value: pkg.id,
          }))}
        />
      </Card>
      <CurationPriceTable
        curationId={curation.id}
        packageId={selectedPackageId}
      />
    </Flex>
  )
}

export default CurationPrice
