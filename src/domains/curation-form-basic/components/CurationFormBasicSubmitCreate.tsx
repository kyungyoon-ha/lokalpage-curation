import { Button, FormInstance } from 'antd'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/router'
import { message } from 'antd'
import { fetchCreateCuration } from '@/lib/curation'
import { CreateCurationRequest } from '@/pages/api/curation/create-curation'

interface Props {
  packageIds: string[]
  form: FormInstance<CreateCurationRequest>
}

const CurationFormBasicSubmitCreate = ({ form, packageIds }: Props) => {
  const queryClient = useQueryClient()
  const router = useRouter()

  const { mutate: createCuration, isPending } = useMutation({
    mutationFn: (data: CreateCurationRequest) => fetchCreateCuration(data),
    onSuccess: () => {
      message.success('큐레이션 생성 완료')
      queryClient.invalidateQueries({ queryKey: ['search-curation'] })
      router.push('/workspace/curation')
    },
    onError: (error: Error) => {
      console.error('큐레이션 생성 에러:', error)
      message.error(`큐레이션 생성 실패: ${error.message}`)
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
        }

        createCuration(formData as CreateCurationRequest)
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
      생성하기
    </Button>
  )
}

export default CurationFormBasicSubmitCreate
