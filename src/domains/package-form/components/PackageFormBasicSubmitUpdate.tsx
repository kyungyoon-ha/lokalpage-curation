import { Button, Flex, message } from 'antd'
import { FormInstance } from 'antd/lib/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useRouter } from 'next/router'
interface Props {
  form: FormInstance<Package>
}

const PackageFormBasicSubmitUpdate = ({ form }: Props) => {
  const router = useRouter()
  const { id } = router.query
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: Package) => {
      const response = await fetch(`http://localhost:3000/api/packages/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Failed to save package')
      }
      return response.json()
    },
    onSuccess: (updatedData) => {
      message.success('패키지 수정 완료')
      queryClient.invalidateQueries({ queryKey: ['packages'] })
      queryClient.setQueryData(['package', id], updatedData)
      form.resetFields()
      router.push('/package')
    },
    onError: () => {
      message.error('패키지 수정 실패')
    },
  })

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      mutate(values)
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
        수정
      </Button>
    </Flex>
  )
}

export default PackageFormBasicSubmitUpdate
