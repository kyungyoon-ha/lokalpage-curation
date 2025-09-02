import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { safeJsonParse } from '@/utils/safeJsonParse'
import { Package } from '@/types/package'

export interface ListPackageRequest {
  packageIds?: string[]
}

export interface ListPackageResponse {
  success: boolean
  data: Package[]
}

// list-package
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

    const { packageIds = [] } = req.body

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) {
      throw new Error('Packages sheet not found')
    }

    const rows = await sheet.getRows()

    // 패키지 데이터 변환
    let packages = rows.map((row) => {
      const rawData = row.toObject()
      return {
        ...rawData,
        couponIds: safeJsonParse(rawData.couponIds, []),
        categorys: safeJsonParse(rawData.categorys, []),
        regions: safeJsonParse(rawData.regions, []),
        duration: parseInt(rawData.duration || '0'),
        balance: parseInt(rawData.balance || '0'),
        deposit: parseInt(rawData.deposit || '0'),
      }
    })

    // packageIds가 제공된 경우 해당하는 패키지들만 필터링
    if (packageIds && packageIds.length > 0) {
      packages = packages.filter((pkg) => {
        const pkg_ = pkg as unknown as Package
        return packageIds.includes(pkg_.id)
      })
    }

    // 최신 순으로 정렬
    packages = packages.reverse()

    res.status(200).json({ success: true, data: packages })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
