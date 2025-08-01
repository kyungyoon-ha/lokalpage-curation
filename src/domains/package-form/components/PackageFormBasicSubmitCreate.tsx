import { Button, Flex, message } from 'antd'
import { FormInstance } from 'antd/lib/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useUserContext } from '@/contexts/useUserContext'
import { useRouter } from 'next/router'

interface Props {
  form: FormInstance<Package>
}

const PackageFormBasicSubmitCreate = ({ form }: Props) => {
  const { admin } = useUserContext()
  const queryClient = useQueryClient()
  const router = useRouter()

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
      queryClient.invalidateQueries({ queryKey: ['packages'] })
      router.push('/package')
    },
    onError: () => {
      message.error('패키지 저장 실패')
    },
  })

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      mutate({ ...values, scheduleIds: [1, 4, 5] })
    })
  }

  return (
    <Flex justify="center">
      <Button
        type="primary"
        onClick={handleSubmit}
        loading={isPending}
        style={{ width: '300px' }}
      >
        저장
      </Button>
    </Flex>
  )
}

export default PackageFormBasicSubmitCreate
