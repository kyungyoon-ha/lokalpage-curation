import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Coupon } from '@/types/coupon'
import { safeJsonParse } from '@/utils/safeJsonParse'
import { Package } from '@/types/package'

export interface GetPackageRequest {
  packageId: string
}

export interface GetPackageResponse {
  success: boolean
  data: Package
}

// get-package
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

    // 필수 필드 검증
    if (!packageId || typeof packageId !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Package ID is required' })
    }

    await doc.loadInfo()

    const packageSheet = doc.sheetsByTitle['Packages']
    if (!packageSheet) {
      throw new Error('Packages sheet not found')
    }

    const packageRows = await packageSheet.getRows()
    const packageRow = packageRows.find((row) => row.get('id') === packageId)

    if (!packageRow) {
      return res
        .status(404)
        .json({ success: false, error: 'Package not found' })
    }

    const couponSheet = doc.sheetsByTitle['Coupons']
    if (!couponSheet) {
      throw new Error('Coupons sheet not found')
    }

    const couponRows = await couponSheet.getRows()
    const rawPackageData = packageRow.toObject()

    const couponIds = safeJsonParse(rawPackageData.couponIds, [])

    const coupons = couponRows
      .filter((row) => {
        const rowId = row.get('id')
        const isIncluded = couponIds.includes(rowId)
        console.log(`Coupon row ID: ${rowId}, Included: ${isIncluded}`)
        return isIncluded
      })
      .map((row) => {
        const rawData = row.toObject()
        return {
          ...rawData,
          balance: parseInt(rawData.balance || '0'),
          deposit: parseInt(rawData.deposit || '0'),
        } as Coupon
      })

    const packageData = {
      ...rawPackageData,
      couponIds: couponIds,
      categorys: safeJsonParse(rawPackageData.categorys, []),
      regions: safeJsonParse(rawPackageData.regions, []),
      duration: parseInt(rawPackageData.duration || '0'),
      balance: parseInt(rawPackageData.balance || '0'),
      deposit: parseInt(rawPackageData.deposit || '0'),
      coupons, // couponIds에 해당하는 실제 쿠폰 객체들
    }

    res.status(200).json({
      success: true,
      data: packageData,
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
