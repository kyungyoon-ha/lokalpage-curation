import { Button, Modal, Form, Select, Tag } from 'antd'
import { useEffect, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

interface Props {
  id: string
  state: CurationState
}

const colorMap = {
  PENDING: { color: 'blue', label: '대기' },
  CONFIRMED: { color: 'green', label: '확정' },
  CANCELLED: { color: 'red', label: '취소' },
  COMPLETED: { color: 'purple', label: '완료' },
  DELETED: { color: 'gray', label: '삭제' },
}

const CurationStateButton = ({ id, state }: Props) => {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedState, setSelectedState] = useState(state)

  const { mutate: updateCurationState, isPending } = useMutation({
    mutationFn: async (state: string) => {
      const response = await fetch(
        `http://localhost:3000/api/curation-state-update`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id, state }),
        },
      )

      if (!response.ok) {
        const errorData = await response.text()
        throw new Error(`상태 업데이트 실패: ${errorData}`)
      }

      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['search-curation'] })
    },
  })

  const handleSubmit = (values: { state: string }) => {
    updateCurationState(values.state)
    setIsOpen(false)
  }

  const handleStateChange = (value: string) => {
    setSelectedState(value as CurationState)
  }

  useEffect(() => {
    setSelectedState(state)
  }, [state])

  return (
    <>
      <Tag
        color={colorMap[state as keyof typeof colorMap].color}
        onClick={() => setIsOpen(true)}
        style={{ cursor: 'pointer' }}
      >
        {colorMap[state as keyof typeof colorMap].label}
      </Tag>

      <Modal open={isOpen} onCancel={() => setIsOpen(false)} footer={null}>
        <Form onFinish={handleSubmit}>
          <Form.Item label="상태" name="state">
            <Select onChange={handleStateChange}>
              <Select.Option
                value="PENDING"
                selected={selectedState === 'PENDING'}
              >
                대기
              </Select.Option>
              <Select.Option
                value="CONFIRMED"
                selected={selectedState === 'CONFIRMED'}
              >
                확정
              </Select.Option>
              <Select.Option
                value="COMPLETED"
                selected={selectedState === 'COMPLETED'}
              >
                완료
              </Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={isPending}
              onClick={() => setIsOpen(false)}
            >
              변경
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default CurationStateButton
