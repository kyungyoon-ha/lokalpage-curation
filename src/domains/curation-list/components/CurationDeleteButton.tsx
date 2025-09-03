import { useMutation } from '@tanstack/react-query'
import { Button, message, Popconfirm } from 'antd'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { DeleteOutlined } from '@ant-design/icons'

interface Props {
  id: string
}

const CurationDeleteButton = ({ id }: Props) => {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)
  const { mutate: deleteCuration, isPending } = useMutation({
    mutationFn: async () => {
      await fetch(`http://localhost:3000/api/curation-delete?id=${id}`, {
        method: 'DELETE',
      })
    },
    onSuccess: () => {
      message.success('큐레이션이 삭제되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['search-curation'] })
    },
    onError: () => {
      message.error('큐레이션 삭제에 실패했습니다.')
    },
  })

  const handleDelete = () => {
    deleteCuration()
  }

  return (
    <Popconfirm
      title="정말 삭제하시겠습니까?"
      onConfirm={handleDelete}
      open={isOpen}
      onCancel={() => setIsOpen(false)}
    >
      <Button
        size="small"
        danger
        onClick={() => setIsOpen(true)}
        loading={isPending}
        icon={<DeleteOutlined />}
      >
        삭제
      </Button>
    </Popconfirm>
  )
}

export default CurationDeleteButton
