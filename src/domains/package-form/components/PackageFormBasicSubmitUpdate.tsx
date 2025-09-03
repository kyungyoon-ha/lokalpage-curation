import { Button, Flex, message } from 'antd'
import { FormInstance } from 'antd/lib/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useRouter } from 'next/router'
import { fetchUpdatePackage } from '@/lib/package'
import { Package } from '@/types/package'
interface Props {
  packageId: string
  form: FormInstance<Package>
}

const PackageFormBasicSubmitUpdate = ({ form, packageId }: Props) => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      fetchUpdatePackage({ ...form.getFieldsValue(), id: packageId }),
    onSuccess: () => {
      message.success('패키지 수정 완료')
      queryClient.invalidateQueries({ queryKey: ['search-package'] })
      form.resetFields()
      router.push('/workspace/package')
    },
    onError: () => {
      message.error('패키지 수정 실패')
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
        수정
      </Button>
    </Flex>
  )
}

export default PackageFormBasicSubmitUpdate
