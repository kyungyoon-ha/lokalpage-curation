import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface DeleteCouponRequest {
  id: string
}

export interface DeleteCouponResponse {
  success: boolean
  message: string
}

// delete-coupon
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'DELETE') {
      res.setHeader('Allow', ['DELETE'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const { id } = req.body

    if (!id || typeof id !== 'string') {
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

    await row.delete()

    res.status(200).json({
      success: true,
      message: 'Coupon deleted successfully',
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
