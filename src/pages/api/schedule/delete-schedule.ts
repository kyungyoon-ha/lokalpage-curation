import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'

export interface DeleteScheduleRequest {
  id: string
}

export interface DeleteScheduleResponse {
  success: boolean
  message: string
}

// delete-schedule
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

    const { id } = req.body

    if (!id || typeof id !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Schedule ID is required' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return res
        .status(404)
        .json({ success: false, error: 'Schedule not found' })
    }

    await row.delete()

    res.status(200).json({
      success: true,
      message: 'Schedule deleted successfully',
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
