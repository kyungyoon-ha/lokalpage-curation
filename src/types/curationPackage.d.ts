export interface CurationPackage {
  id: string
  curationId: string
  packageId: string
  title: string
  productId: string
  amount: number
  deposit: number
  balance: number
  createdAt: string
  deletedAt?: string
}

export interface CreateCurationPackageRequest {
  curationId: string
  packageId: string
  title: string
  productId: string
  amount: number
  deposit: number
  balance: number
}

export interface UpdateCurationPackageRequest {
  curationId?: string
  packageId?: string
  title?: string
  productId?: string
  amount?: number
  deposit?: number
  balance?: number
}
