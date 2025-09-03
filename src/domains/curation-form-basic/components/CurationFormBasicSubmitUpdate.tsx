import { Button, FormInstance } from 'antd'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/router'
import { message } from 'antd'
import { UpdateCurationRequest } from '@/pages/api/curation/update-curation'
import { fetchUpdateCuration } from '@/lib/curation'

interface Props {
  packageIds: string[]
  form: FormInstance<UpdateCurationRequest>
}

const CurationFormBasicSubmitUpdate = ({ form, packageIds }: Props) => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { id } = router.query

  const { mutate: updateCuration, isPending } = useMutation({
    mutationFn: (data: UpdateCurationRequest) => fetchUpdateCuration(data),
    onSuccess: () => {
      message.success('큐레이션 수정 완료')
      queryClient.invalidateQueries({ queryKey: ['search-curation'] })
      queryClient.invalidateQueries({ queryKey: ['get-curation', id] })
      form.resetFields()
      router.push('/workspace/curation')
    },
    onError: (error: Error) => {
      console.error('큐레이션 수정 에러:', error)
      message.error(`큐레이션 수정 실패: ${error.message}`)
    },
  })

  const handleSubmit = () => {
    if (packageIds.length === 0) {
      message.error('패키지를 선택하세요.')
      return
    }

    form
      .validateFields()
      .then((values) => {
        const formData = {
          ...values,
          packageIds,
          id: id as string,
        }
        console.log('전송할 데이터:', formData)
        updateCuration(formData as UpdateCurationRequest)
      })
      .catch((error) => {
        console.error('폼 검증 에러:', error)
        message.error('폼 입력을 확인해주세요.')
      })
  }

  return (
    <Button
      type="primary"
      block
      disabled={packageIds.length === 0}
      loading={isPending}
      onClick={handleSubmit}
    >
      큐레이션 수정하기
    </Button>
  )
}

export default CurationFormBasicSubmitUpdate
