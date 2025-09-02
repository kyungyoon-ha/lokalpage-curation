import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface UpdateCurationPackageRequest {
  id: string
  curationId?: string
  packageId?: string
  title?: string
  description?: string
  productId?: string
  amount?: number
  deposit?: number
  balance?: number
}

export interface UpdateCurationPackageResponse {
  success: boolean
  data: {
    id: string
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
  } | null
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<UpdateCurationPackageResponse>,
) {
  if (req.method !== 'PUT') {
    return res
      .status(405)
      .json({ success: false, data: null, error: 'Method not allowed' })
  }

  try {
    const { id, ...updateData } = req.body

    if (!id) {
      return res
        .status(400)
        .json({ success: false, data: null, error: 'Missing required id' })
    }

    const sheet = doc.sheetsByTitle['CurationPackages']
    const rows = await sheet.getRows()

    const row = rows.find((r) => r.get('id') === id)
    if (!row) {
      return res.status(404).json({
        success: false,
        data: null,
        error: 'Curation package not found',
      })
    }

    // Update fields if provided
    if (updateData.curationId !== undefined)
      row.set('curationId', updateData.curationId)
    if (updateData.packageId !== undefined)
      row.set('packageId', updateData.packageId)
    if (updateData.title !== undefined) row.set('title', updateData.title)
    if (updateData.description !== undefined)
      row.set('description', updateData.description)
    if (updateData.productId !== undefined)
      row.set('productId', updateData.productId)
    if (updateData.amount !== undefined)
      row.set('amount', updateData.amount.toString())
    if (updateData.deposit !== undefined)
      row.set('deposit', updateData.deposit.toString())
    if (updateData.balance !== undefined)
      row.set('balance', updateData.balance.toString())

    row.set('updatedAt', new Date().toISOString())
    await row.save()

    const updatedData = {
      id: row.get('id'),
      curationId: row.get('curationId'),
      packageId: row.get('packageId'),
      title: row.get('title'),
      description: row.get('description'),
      productId: row.get('productId'),
      amount: row.get('amount'),
      deposit: row.get('deposit'),
      balance: row.get('balance'),
      createdAt: row.get('createdAt'),
      updatedAt: row.get('updatedAt'),
    }

    res.status(200).json({ success: true, data: updatedData })
  } catch (error) {
    console.error('Error updating curation package:', error)
    res
      .status(500)
      .json({ success: false, data: null, error: 'Internal server error' })
  }
}
