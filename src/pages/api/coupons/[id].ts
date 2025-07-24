import { NextApiRequest, NextApiResponse } from 'next'
import { couponService } from '../../../lib/couponService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { id } = req.query

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid coupon ID' })
  }

  try {
    switch (req.method) {
      case 'GET':
        const coupon = await couponService.getCouponById(id)
        if (!coupon) {
          return res.status(404).json({ error: 'Coupon not found' })
        }
        return res.status(200).json({ data: coupon })

      case 'PUT':
        const updatedCoupon = await couponService.updateCoupon(id, req.body)
        return res.status(200).json({ data: updatedCoupon })

      case 'DELETE':
        const deleted = await couponService.deleteCoupon(id)
        if (!deleted) {
          return res.status(404).json({ error: 'Coupon not found' })
        }
        return res.status(200).json({ data: true })

      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('Coupon API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
