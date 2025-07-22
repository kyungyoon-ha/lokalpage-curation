import { Button, message } from 'antd'
import { FormInstance } from 'antd/lib/form'
import { useMutation } from '@tanstack/react-query'
import { useUserContext } from '@/contexts/useUserContext'

interface Props {
  title: string
  form: FormInstance<Package>
}

const PackageSubmitButton = ({ title, form }: Props) => {
  const { admin } = useUserContext()

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: Package) => {
      const response = await fetch('http://localhost:3000/api/packages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, createdBy: admin?.username || '' }),
      })
      if (!response.ok) {
        throw new Error('Failed to save package')
      }
      return response.json()
    },
    onSuccess: () => {
      message.success('패키지 저장 완료')
    },
    onError: () => {
      message.error('패키지 저장 실패')
    },
  })

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      mutate(values)
    })
  }

  return (
    <Button type="primary" onClick={handleSubmit} loading={isPending}>
      {title}
    </Button>
  )
}

export default PackageSubmitButton
