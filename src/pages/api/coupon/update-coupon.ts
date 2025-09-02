import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon, CouponCategory } from '@/types/coupon'

export interface UpdateCouponResponse {
  success: boolean
  data: Coupon
}

export interface UpdateCouponRequest {
  id: string
  title?: string
  description?: string
  balance?: number
  deposit?: number
  category?: CouponCategory
}

// update-coupon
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

    const { id, ...updateData }: UpdateCouponRequest & { id: string } = req.body

    if (!id) {
      return res
        .status(400)
        .json({ success: false, error: 'Coupon ID is required' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return res.status(404).json({ success: false, error: 'Coupon not found' })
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
    if (updateData.balance !== undefined) {
      updateFields.balance = updateData.balance.toString()
    }
    if (updateData.deposit !== undefined) {
      updateFields.deposit = updateData.deposit.toString()
    }
    if (updateData.category !== undefined) {
      updateFields.category = updateData.category
    }

    // 행 업데이트
    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()

    // 업데이트된 데이터 반환
    const updatedData = row.toObject()
    const coupon: Coupon = {
      id: updatedData.id,
      title: updatedData.title,
      description: updatedData.description,
      balance: parseInt(updatedData.balance || '0'),
      deposit: parseInt(updatedData.deposit || '0'),
      category: updatedData.category as CouponCategory,
    }

    res.status(200).json({ success: true, data: coupon })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
