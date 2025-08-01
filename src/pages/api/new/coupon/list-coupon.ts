import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon } from '@/types/coupon'

export interface ListCouponRequest {
  packageId: string
}

export interface ListCouponResponse {
  success: boolean
  data: Coupon[]
}

// list-coupon
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', ['POST'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const { packageId } = req.body

    if (!packageId || typeof packageId !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid packageId' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()

    const coupons = rows
      .filter((row) => row.get('packageId') === packageId)
      .map((row) => {
        const rawData = row.toObject()
        return {
          ...rawData,
          balance: parseInt(rawData.balance || '0'),
          deposit: parseInt(rawData.deposit || '0'),
        } as Coupon
      })

    res.status(200).json({ success: true, data: coupons })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
