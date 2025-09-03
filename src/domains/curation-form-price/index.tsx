import { Card, Radio, Typography, Flex, Spin } from 'antd'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { fetchGetCuration } from '@/lib/curation'
import CurationPriceTable from '@/domains/curation-form-price/components/CurationPriceTable'
import { css } from '@emotion/react'

const { Title } = Typography

const CurationFormPrice = () => {
  const router = useRouter()
  const id = router.query.id as string
  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-curation', id],
    queryFn: () => fetchGetCuration({ curationId: id }),
    enabled: !!id,
  })
  const curation = data?.data

  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    null,
  )

  useEffect(() => {
    if (curation) {
      setSelectedPackageId(curation.packages[0]?.id || null)
    }
  }, [curation])

  const packages = curation?.packages || []
  if (isLoading)
    return (
      <Card
        css={WrapperCSS}
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <Spin />
      </Card>
    )
  if (isError) return <div>Error</div>

  return (
    <Flex gap={24} vertical css={WrapperCSS}>
      <Card style={{ width: '100%' }}>
        <Title level={5} style={{ marginBottom: 8 }}>
          패키지 선택
        </Title>
        <Radio.Group
          value={selectedPackageId}
          onChange={(e) => setSelectedPackageId(e.target.value)}
          style={{ width: '100%' }}
        >
          {packages.map((pkg) => (
            <Radio
              key={pkg.id}
              value={pkg.id}
              style={{ display: 'block', marginBottom: 8 }}
            >
              {pkg.title}
            </Radio>
          ))}
        </Radio.Group>
      </Card>
      <CurationPriceTable
        curationId={curation?.id}
        packageId={selectedPackageId}
      />
    </Flex>
  )
}

export default CurationFormPrice

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
