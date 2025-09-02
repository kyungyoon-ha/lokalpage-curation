import { css } from '@emotion/react'
import { useState } from 'react'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import CurationFormNav from './components/CurationFormNav'
import CurationFormBasic from './components/CurationFormBasic'
import CurationPrice from './components/CurationPrice'
import { fetchGetCuration } from '@/lib/curation'
import { Flex } from 'antd'

const CurationForm = () => {
  const router = useRouter()
  const id = router.query.id as string

  const [step, setStep] = useState<'basic' | 'price'>('basic')

  const { data, isLoading, isError } = useQuery({
    queryKey: ['curation', id],
    queryFn: () => fetchGetCuration({ curationId: id }),
    enabled: !!id,
  })

  const curation = data?.data
  if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error</div>
  // if (!curation) return <div>Curation not found</div>

  return (
    <Flex css={WrapperCSS} vertical gap={32}>
      <CurationFormNav step={step} setStep={setStep} isEdit={!!id} />
      {step === 'basic' && (
        <CurationFormBasic curation={curation} isEdit={!!id} />
      )}
      {step === 'price' && <CurationPrice curation={curation} />}
    </Flex>
  )
}

export default CurationForm

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
