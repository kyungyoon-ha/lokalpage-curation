import { Button, Flex } from 'antd'

interface Props {
  step: 'basic' | 'price'
  setStep: (step: 'basic' | 'price') => void
  isEdit: boolean
}

const CurationFormNav = ({ step, setStep, isEdit }: Props) => {
  return (
    <Flex justify="center" gap={8}>
      <Button
        onClick={() => setStep('basic')}
        type={step === 'basic' ? 'primary' : 'default'}
      >
        기본 정보 수정
      </Button>
      {isEdit && (
        <Button
          onClick={() => setStep('price')}
          type={step === 'price' ? 'primary' : 'default'}
        >
          가격 수정
        </Button>
      )}
    </Flex>
  )
}

export default CurationFormNav
