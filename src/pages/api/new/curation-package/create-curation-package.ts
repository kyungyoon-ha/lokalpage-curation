import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface CreateCurationPackageRequest {
  curationId: string
  packageId: string
  title: string
  description: string
  productId: string
  amount: number
  deposit: number
  balance: number
}

export interface CreateCurationPackageResponse {
  success: boolean
  data: {
    curationId: string
    packageId: string
    title: string
    description: string
    productId: string
    amount: string
    deposit: string
    balance: string
    createdAt: string
    updatedAt: string
  }
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CreateCurationPackageResponse>,
) {
  if (req.method !== 'POST') {
    return res
      .status(405)
      .json({ success: false, data: null, error: 'Method not allowed' })
  }

  try {
    const {
      curationId,
      packageId,
      title,
      description,
      productId,
      amount,
      deposit,
      balance,
    } = req.body

    if (
      !curationId ||
      !packageId ||
      !title ||
      amount === undefined ||
      deposit === undefined ||
      balance === undefined
    ) {
      return res
        .status(400)
        .json({ success: false, data: null, error: 'Missing required fields' })
    }

    const sheet = doc.sheetsByTitle['CurationPackages']
    const id = `curation_package_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const newRow = {
      id,
      curationId,
      packageId,
      title,
      description,
      productId,
      amount: amount.toString(),
      deposit: deposit.toString(),
      balance: balance.toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await sheet.addRow(newRow)

    res.status(201).json({ success: true, data: newRow })
  } catch (error) {
    console.error('Error creating curation package:', error)
    res
      .status(500)
      .json({ success: false, data: null, error: 'Internal server error' })
  }
}
