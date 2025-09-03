// === 신규 생성 ===

interface Curation {
  id: string
  customerName: string
  amountAdult: number
  amountKid: number
  startDate: string
  duration: string
  packageIds?: string[]
  packages?: Package[]
  createdAt: string
  updatedAt: string
  state: CurationState
}

type CurationState =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'DELETED'

interface CurationPackageProductOption {
  id: string
  curationId: string
  packageId: string
  productId: string
  optionId: string
  selectedCount: number
  deposit: number
  balance: number
}
