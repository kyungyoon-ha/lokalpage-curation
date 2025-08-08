import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface ListCurationPackageRequest {
  curationId: string
  packageId: string
}

export interface ListCurationPackageResponse {
  success: boolean
  data: CurationPackage[]
}

interface CurationPackage {
  id: string
  curationId: string
  packageId: string
  title: string
  productId: string
  amount: number
  deposit: number
  balance: number
  createdAt: string
  updatedAt: string
}

// list-curation-package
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

    const { curationId, packageId } = req.body

    if (!curationId || typeof curationId !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid curationId' })
    }

    if (!packageId || typeof packageId !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid packageId' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['CurationPackages']
    if (!sheet) {
      throw new Error('CurationPackages sheet not found')
    }

    const rows = await sheet.getRows()

    const curationPackages = rows
      .filter(
        (row) =>
          row.get('curationId') === curationId &&
          row.get('packageId') === packageId,
      )
      .map((row) => {
        const rawData = row.toObject()
        return {
          ...rawData,
          amount: parseInt(rawData.amount || '0'),
          deposit: parseInt(rawData.deposit || '0'),
          balance: parseInt(rawData.balance || '0'),
        } as CurationPackage
      })

    res.status(200).json({ success: true, data: curationPackages })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
