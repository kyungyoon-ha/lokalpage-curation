import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface DeletePackageRequest {
  packageId: string
}

export interface DeletePackageResponse {
  success: boolean
  message: string
}

// delete-package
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

    const { packageId } = req.body

    if (!packageId || typeof packageId !== 'string') {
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
    const row = rows.find((row) => row.get('id') === packageId)

    if (!row) {
      return res
        .status(404)
        .json({ success: false, error: 'Package not found' })
    }

    // 패키지를 삭제하지 않고 state를 inactive로 변경
    row.set('state', 'inactive')
    row.set('updatedAt', new Date().toISOString())
    await row.save()

    res.status(200).json({
      success: true,
      message: 'Package deactivated successfully',
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
