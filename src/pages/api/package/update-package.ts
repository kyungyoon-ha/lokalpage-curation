import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { safeJsonParse } from '@/utils/safeJsonParse'
import { Package } from '@/types/package'

export interface UpdatePackageRequest {
  id: string
  title?: string
  description?: string
  state?: 'active' | 'inactive' | 'draft'
  recommendReason?: string
  thumbnailUrl?: string
  couponIds?: string[]
  categorys?: string[]
  regions?: string[]
  duration?: number
  balance?: number
  deposit?: number
}

export interface UpdatePackageResponse {
  success: boolean
  data: Package
}

// update-package
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'PUT') {
      res.setHeader('Allow', ['PUT'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const { id, ...updateData }: UpdatePackageRequest = req.body

    if (!id) {
      return res
        .status(400)
        .json({ success: false, error: 'Package ID is required' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) {
      throw new Error('Packages sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return res
        .status(404)
        .json({ success: false, error: 'Package not found' })
    }

    // 업데이트할 필드들
    const updateFields: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    }

    if (updateData.title !== undefined) {
      updateFields.title = updateData.title
    }
    if (updateData.description !== undefined) {
      updateFields.description = updateData.description
    }
    if (updateData.state !== undefined) {
      updateFields.state = updateData.state
    }
    if (updateData.recommendReason !== undefined) {
      updateFields.recommendReason = updateData.recommendReason
    }
    if (updateData.thumbnailUrl !== undefined) {
      updateFields.thumbnailUrl = updateData.thumbnailUrl
    }
    if (updateData.couponIds !== undefined) {
      updateFields.couponIds = JSON.stringify(updateData.couponIds)
    }
    if (updateData.categorys !== undefined) {
      updateFields.categorys = JSON.stringify(updateData.categorys)
    }
    if (updateData.regions !== undefined) {
      updateFields.regions = JSON.stringify(updateData.regions)
    }
    if (updateData.duration !== undefined) {
      updateFields.duration = updateData.duration.toString()
    }
    if (updateData.balance !== undefined) {
      updateFields.balance = updateData.balance.toString()
    }
    if (updateData.deposit !== undefined) {
      updateFields.deposit = updateData.deposit.toString()
    }

    // 행 업데이트
    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()

    // 업데이트된 데이터 반환
    const updatedData = row.toObject()
    const packageData = {
      ...updatedData,
      couponIds: safeJsonParse(updatedData.couponIds, []),
      categorys: safeJsonParse(updatedData.categorys, []),
      regions: safeJsonParse(updatedData.regions, []),
      duration: parseInt(updatedData.duration || '0'),
      balance: parseInt(updatedData.balance || '0'),
      deposit: parseInt(updatedData.deposit || '0'),
    }

    res.status(200).json({ success: true, data: packageData })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
