import { Card, Select, Typography } from 'antd'
import { useState } from 'react'

const { Title } = Typography

interface Props {
  curation: Curation
}

const CurationPrice = ({ curation }: Props) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    null,
  )

  const packages = curation.packages || []

  return (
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
  )
}

export default CurationPrice
