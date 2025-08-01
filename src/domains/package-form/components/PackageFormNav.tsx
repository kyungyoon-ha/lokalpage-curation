import { Button, Flex } from 'antd'

interface Props {
  step: 'basic' | 'schedule' | 'price'
  setStep: (step: 'basic' | 'schedule' | 'price') => void
  isEdit: boolean
}

const PackageFormNav = ({ step, setStep, isEdit }: Props) => {
  return (
    <Flex justify="center" gap={8}>
      <Button
        onClick={() => setStep('basic')}
        type={step === 'basic' ? 'primary' : 'default'}
      >
        기본 정보
      </Button>
      {isEdit && (
        <Button
          onClick={() => setStep('schedule')}
          type={step === 'schedule' ? 'primary' : 'default'}
        >
          일정
        </Button>
      )}
      {isEdit && (
        <Button
          onClick={() => setStep('price')}
          type={step === 'price' ? 'primary' : 'default'}
        >
          가격
        </Button>
      )}
    </Flex>
  )
}

export default PackageFormNav
