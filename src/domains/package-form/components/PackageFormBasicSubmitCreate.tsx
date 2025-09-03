import { Button, Flex, message } from 'antd'
import { FormInstance } from 'antd/lib/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useUserContext } from '@/contexts/useUserContext'
import { useRouter } from 'next/router'
import { fetchCreatePackage } from '@/lib/package'
import { Package } from '@/types/package'

interface Props {
  form: FormInstance<Package>
}

const PackageFormBasicSubmitCreate = ({ form }: Props) => {
  const { admin } = useUserContext()
  const queryClient = useQueryClient()
  const router = useRouter()

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      fetchCreatePackage({
        ...form.getFieldsValue(),

        createdBy: admin?.username || '',
      }),
    onSuccess: () => {
      message.success('패키지 저장 완료')
      queryClient.invalidateQueries({ queryKey: ['search-package'] })
      router.push('/workspace/package')
    },
    onError: () => {
      message.error('패키지 저장 실패')
    },
  })

  return (
    <Flex justify="center">
      <Button
        type="primary"
        onClick={() => mutate()}
        loading={isPending}
        style={{ width: '300px' }}
      >
        저장
      </Button>
    </Flex>
  )
}

export default PackageFormBasicSubmitCreate
