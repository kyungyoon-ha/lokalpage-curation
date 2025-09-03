import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface DeleteCurationRequest {
  curationId: string
}

export interface DeleteCurationResponse {
  success: boolean
  data?: {
    message: string
  }
  error?: string
}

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

    const { curationId } = req.body

    if (!curationId) {
      return res.status(400).json({
        success: false,
        error: 'curationId is required',
      })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) {
      throw new Error('Curations sheet not found')
    }

    const rows = await sheet.getRows()
    const curationRow = rows.find((row) => row.get('id') === curationId)

    if (!curationRow) {
      return res.status(404).json({
        success: false,
        error: 'Curation not found',
      })
    }

    curationRow.set('state', 'DELETED')
    curationRow.set('updatedAt', new Date().toISOString())
    await curationRow.save()

    res.status(200).json({
      success: true,
      data: {
        message: 'Curation deleted successfully',
      },
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
