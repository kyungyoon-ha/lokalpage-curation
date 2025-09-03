import { useState } from 'react'
import { CurationPackage } from '@/types/curationPackage'

const useCurationPriceUpdate = () => {
  const [editingCurationPackage, setEditingCurationPackage] =
    useState<CurationPackage | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isCreateMode, setIsCreateMode] = useState(false)

  const onEditCurationPackage = (curationPackage: CurationPackage) => {
    setEditingCurationPackage(curationPackage)
    setIsCreateMode(false)
    setIsModalVisible(true)
  }

  const onCreateCurationPackage = (
    curationPackage?: CurationPackage | null,
  ) => {
    setEditingCurationPackage(curationPackage ?? null)
    setIsCreateMode(true)
    setIsModalVisible(true)
  }

  const onModalCancel = () => {
    setIsModalVisible(false)
    setEditingCurationPackage(null)
    setIsCreateMode(false)
  }

  return {
    editingCurationPackage,
    isModalVisible,
    isCreateMode,
    onEditCurationPackage,
    onCreateCurationPackage,
    onModalCancel,
  }
}

export default useCurationPriceUpdate
