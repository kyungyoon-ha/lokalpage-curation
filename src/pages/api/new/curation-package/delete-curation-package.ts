import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface DeleteCurationPackageRequest {
  curationPackageId: string
}

export interface DeleteCurationPackageResponse {
  success: boolean
  data: boolean
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<DeleteCurationPackageResponse>,
) {
  if (req.method !== 'DELETE') {
    return res
      .status(405)
      .json({ success: false, data: false, error: 'Method not allowed' })
  }

  try {
    const { curationPackageId } = req.body

    if (!curationPackageId) {
      return res
        .status(400)
        .json({ success: false, data: false, error: 'Missing required id' })
    }

    const sheet = doc.sheetsByTitle['CurationPackages']
    const rows = await sheet.getRows()

    const row = rows.find((r) => r.get('id') === curationPackageId)
    if (!row) {
      return res.status(404).json({
        success: false,
        data: false,
        error: 'Curation package not found',
      })
    }

    await row.delete()

    res.status(200).json({ success: true, data: true })
  } catch (error) {
    console.error('Error deleting curation package:', error)
    res
      .status(500)
      .json({ success: false, data: false, error: 'Internal server error' })
  }
}
