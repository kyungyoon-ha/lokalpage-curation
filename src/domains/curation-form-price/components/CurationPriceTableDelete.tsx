import { fetchDeleteCurationPackage } from '@/lib/curationPackage'
import { Button, message, Popconfirm } from 'antd'
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import { DeleteOutlined } from '@ant-design/icons'

interface Props {
  title?: string
  curationPackageId: string
}

const CurationPriceTableDelete = ({
  title = '삭제',
  curationPackageId,
}: Props) => {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)

  const { mutate: deleteCurationPackage } = useMutation({
    mutationFn: () => fetchDeleteCurationPackage({ curationPackageId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['get-curation-package'] })
      message.success('패키지가 삭제되었습니다.')
      setIsOpen(false)
    },
  })

  return (
    <Popconfirm
      title="정말 삭제하시겠습니까?"
      onConfirm={() => deleteCurationPackage()}
      okText="삭제"
      cancelText="취소"
      open={isOpen}
      onCancel={() => setIsOpen(false)}
    >
      <Button
        danger
        size="small"
        onClick={() => setIsOpen(true)}
        icon={<DeleteOutlined />}
      >
        {title}
      </Button>
    </Popconfirm>
  )
}

export default CurationPriceTableDelete
