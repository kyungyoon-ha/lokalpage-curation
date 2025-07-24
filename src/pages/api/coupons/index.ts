import { NextApiRequest, NextApiResponse } from 'next'
import { couponService } from '../../../lib/couponService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    switch (req.method) {
      case 'GET':
        const coupons = await couponService.getAllCoupons()
        return res.status(200).json({ data: coupons })

      case 'POST':
        const newCoupon = await couponService.createCoupon(req.body)
        return res.status(201).json({ data: newCoupon })

      default:
        res.setHeader('Allow', ['GET', 'POST'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('Coupons API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
