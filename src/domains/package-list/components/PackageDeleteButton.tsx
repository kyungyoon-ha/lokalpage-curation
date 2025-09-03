import { useMutation } from '@tanstack/react-query'
import { Button, message, Popconfirm } from 'antd'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { fetchDeletePackage } from '@/lib/package'
import { DeleteOutlined } from '@ant-design/icons'

interface Props {
  packageId: string
}

const PackageDeleteButton = ({ packageId }: Props) => {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)
  const { mutate: deletePackage, isPending } = useMutation({
    mutationFn: () => fetchDeletePackage({ packageId }),
    onSuccess: () => {
      message.success('패키지가 삭제되었습니다.')
      queryClient.invalidateQueries({ queryKey: ['search-package'] })
    },
    onError: () => {
      message.error('패키지 삭제에 실패했습니다.')
    },
  })

  const handleDelete = () => {
    deletePackage()
  }

  return (
    <Popconfirm
      title="정말 삭제하시겠습니까?"
      onConfirm={handleDelete}
      open={isOpen}
      onCancel={() => setIsOpen(false)}
    >
      <Button
        type="primary"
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

export default PackageDeleteButton
