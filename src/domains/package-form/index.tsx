import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Form, message, Spin } from 'antd'
import PackageFormBasicInfo from './components/PackageFormBasicInfo'
import PackageFormMdReason from './components/PackageFormMdReason'
// import PackageScheduleEditor from './components/PackageScheduleEditor'
// import PackageFormPayCouponAppeal from './components/PackageFormPayCouponAppeal'
import BlockEditModal from './components/BlockEditModal'
// import PreviewModal from './components/PreviewModal'
import { css } from '@emotion/react'
import PackageFormSubmitCreate from './components/PackageFormSubmitCreate'
import { useQuery } from '@tanstack/react-query'
import PackageFormSubmitUpdate from './components/PackageFormSubmitUpdate'

type ScheduleBlock = {
  id: number
  name: string
  day: number
  start: number
  end: number
  type: string
}

const PackageForm: React.FC = () => {
  const router = useRouter()
  const { id } = router.query
  const [form] = Form.useForm()

  // const [daysDraft, setDaysDraft] = useState([
  //   { day: 1, label: 'DAY1' },
  //   { day: 2, label: 'DAY2' },
  //   { day: 3, label: 'DAY3' },
  // ])
  const [scheduleDraft, setScheduleDraft] = useState<ScheduleBlock[]>([])
  const [editingBlock, setEditingBlock] = useState<ScheduleBlock | null>(null)
  const [blockEditModalOpen, setBlockEditModalOpen] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['package', id],
    queryFn: async () => {
      const response = await fetch(`/api/packages/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch package')
      }
      return response.json()
    },
    enabled: !!id,
  })

  // const [previewOpen, setPreviewOpen] = useState(false)

  // const addDay = () => {
  //   const nextDay = daysDraft.length + 1
  //   setDaysDraft([...daysDraft, { day: nextDay, label: `DAY${nextDay}` }])
  // }
  // const removeDay = (day: number) => {
  //   if (daysDraft.length <= 1) return
  //   setDaysDraft(daysDraft.filter((d) => d.day !== day))
  //   setScheduleDraft(scheduleDraft.filter((b) => b.day !== day))
  // }
  // const moveDay = (fromIdx: number, toIdx: number) => {
  //   if (toIdx < 0 || toIdx >= daysDraft.length) return
  //   const newDays = [...daysDraft]
  //   const [moved] = newDays.splice(fromIdx, 1)
  //   newDays.splice(toIdx, 0, moved)
  //   setDaysDraft(
  //     newDays.map((d, i) => ({ ...d, day: i + 1, label: `DAY${i + 1}` })),
  //   )
  //   const dayMap = newDays.map((d, i) => ({ old: d.day, new: i + 1 }))
  //   setScheduleDraft(
  //     scheduleDraft.map((b) => {
  //       const found = dayMap.find((m) => m.old === b.day)
  //       return found ? { ...b, day: found.new } : b
  //     }),
  //   )
  // }
  // const addScheduleBlock = (day: number, hour: number) => {
  //   setEditingBlock({
  //     id: Date.now(),
  //     name: '',
  //     day,
  //     start: hour,
  //     end: hour + 1,
  //     type: '투어',
  //   })
  //   setBlockEditModalOpen(true)
  // }
  // const openBlockEdit = (block: ScheduleBlock) => {
  //   setEditingBlock(block)
  //   setBlockEditModalOpen(true)
  // }
  const saveBlockEdit = () => {
    if (!editingBlock) return
    if (!editingBlock.name) {
      message.error('일정명을 입력하세요.')
      return
    }
    if (editingBlock.end <= editingBlock.start) {
      message.error('종료시간은 시작시간보다 커야 합니다.')
      return
    }
    const overlap = scheduleDraft.some(
      (b) =>
        b.id !== editingBlock.id &&
        b.day === editingBlock.day &&
        !(b.end <= editingBlock.start || b.start >= editingBlock.end),
    )
    if (overlap) {
      message.error('해당 시간에 이미 다른 일정이 있습니다.')
      return
    }
    setScheduleDraft((draft) => {
      const exists = draft.find((b) => b.id === editingBlock.id)
      if (exists) {
        return draft.map((b) => (b.id === editingBlock.id ? editingBlock : b))
      } else {
        return [...draft, editingBlock]
      }
    })
    setBlockEditModalOpen(false)
  }
  const deleteBlockEdit = () => {
    if (!editingBlock) return
    setScheduleDraft((draft) => draft.filter((b) => b.id !== editingBlock.id))
    setBlockEditModalOpen(false)
  }
  // const removeScheduleBlock = (id: number) => {
  //   const block = scheduleDraft.find((b) => b.id === id)
  //   if (block) openBlockEdit(block)
  // }
  // const getPreviewData = () => {
  //   const values = form.getFieldsValue()
  //   return {
  //     ...values,
  //     schedule: scheduleDraft,
  //     days: daysDraft,
  //   }
  // }

  useEffect(() => {
    const dataPackage = data?.data
    if (dataPackage) {
      form.setFieldsValue(dataPackage)
    }
  }, [data, form])

  if (isLoading) {
    return (
      <div css={WrapperCSS}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
          }}
        >
          <Spin />
        </div>
      </div>
    )
  }

  return (
    <div css={WrapperCSS}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: 16,
        }}
      >
        {/* <Button type="primary" onClick={() => setPreviewOpen(true)}>
          미리보기
        </Button> */}
      </div>
      <div style={{ display: 'flex', gap: 32 }}>
        <div style={{ flex: 1 }}>
          <Form form={form} layout="vertical">
            <PackageFormBasicInfo />
            <PackageFormMdReason />
            {/* <PackageScheduleEditor
              daysDraft={daysDraft}
              scheduleDraft={scheduleDraft}
              addDay={addDay}
              removeDay={removeDay}
              moveDay={moveDay}
              addScheduleBlock={addScheduleBlock}
              removeScheduleBlock={removeScheduleBlock}
            /> */}
            {/* <PackageFormPayCouponAppeal /> */}
            <Form.Item>
              {id ? (
                <PackageFormSubmitUpdate form={form} />
              ) : (
                <PackageFormSubmitCreate form={form} />
              )}
            </Form.Item>
          </Form>
        </div>
      </div>
      <BlockEditModal
        open={blockEditModalOpen}
        editingBlock={editingBlock}
        onCancel={() => setBlockEditModalOpen(false)}
        onOk={saveBlockEdit}
        onDelete={deleteBlockEdit}
        onChangeEditingBlock={(block) => setEditingBlock(block)}
        scheduleDraft={scheduleDraft}
        category={form.getFieldValue('category')}
      />
      {/* <PreviewModal
        open={previewOpen}
        onCancel={() => setPreviewOpen(false)}
        packageData={getPreviewData()}
      /> */}
    </div>
  )
}

export default PackageForm

const WrapperCSS = css`
  max-width: 800px;
  margin: 32px auto;
`
