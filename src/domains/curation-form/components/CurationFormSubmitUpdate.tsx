import { Button, FormInstance } from 'antd'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/router'
import { message } from 'antd'

interface Props {
  packageIds: string[]
  form: FormInstance<CreateCurationRequest>
}

const CurationFormSubmitUpdate = ({ form, packageIds }: Props) => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { id } = router.query

  const { mutate: updateCuration, isPending } = useMutation({
    mutationFn: async (data: CreateCurationRequest) => {
      const response = await fetch(
        `http://localhost:3000/api/curations/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        },
      )

      if (!response.ok) {
        const errorData = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorData}`)
      }

      return response.json()
    },
    onSuccess: (updatedData) => {
      message.success('큐레이션 수정 완료')
      queryClient.invalidateQueries({ queryKey: ['curations'] })
      queryClient.setQueryData(['curation', id], updatedData)
      form.resetFields()
      router.push('/curation')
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
        }
        console.log('전송할 데이터:', formData)
        updateCuration(formData as CreateCurationRequest)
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
      style={{ height: 48, fontSize: 18, fontWeight: 600 }}
      onClick={handleSubmit}
    >
      수정하기
    </Button>
  )
}

export default CurationFormSubmitUpdate
