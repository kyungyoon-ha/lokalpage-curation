import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { CurationPackage } from '@/types/curationPackage'

export interface ListCurationPackageRequest {
  curationId: string
  packageIds: string[]
}

export interface ListCurationPackageResponse {
  success: boolean
  data: CurationPackage[]
  error?: string
}

// list-curation-package
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ListCurationPackageResponse>,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      data: [],
      error: 'Method not allowed',
    })
  }

  try {
    const { curationId, packageIds } = req.body

    if (
      !curationId ||
      !packageIds ||
      !Array.isArray(packageIds) ||
      packageIds.length === 0
    ) {
      return res.status(400).json({
        success: false,
        data: [],
        error: 'curationId와 packageIds 배열이 필요합니다',
      })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['CurationPackages']
    if (!sheet) {
      throw new Error('CurationPackages sheet not found')
    }

    const rows = await sheet.getRows()

    // 조건에 맞는 데이터 필터링
    const filteredData = rows
      .filter((row) => {
        const rowCurationId = row.get('curationId')
        const rowPackageId = row.get('packageId')

        return rowCurationId === curationId && packageIds.includes(rowPackageId)
      })
      .map((row) => {
        const rawData = row.toObject()
        return {
          id: rawData.id,
          curationId: rawData.curationId,
          packageId: rawData.packageId,
          title: rawData.title,
          description: rawData.description,
          productId: rawData.productId,
          amount: parseInt(rawData.amount || '0'),
          deposit: parseInt(rawData.deposit || '0'),
          balance: parseInt(rawData.balance || '0'),
          createdAt: rawData.createdAt,
          updatedAt: rawData.updatedAt,
        } as CurationPackage
      })

    return res.status(200).json({
      success: true,
      data: filteredData,
    })
  } catch (error) {
    console.error('Error fetching curation packages:', error)
    return res.status(500).json({
      success: false,
      data: [],
      error: 'Internal server error',
    })
  }
}
