import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Schedule } from '@/types/schedule'

export interface ListScheduleRequest {
  packageId: string
}

export interface ListScheduleResponse {
  success: boolean
  data: Schedule[]
}

// list-schedule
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

    if (!packageId || typeof packageId !== 'string') {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid packageId' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()

    const schedules = rows
      .filter((row) => row.get('packageId') === packageId)
      .map((row) => {
        const rawData = row.toObject()
        return {
          ...rawData,
          day: parseInt(rawData.day || '0'),
          duration: parseInt(rawData.duration || '0'),
        } as Schedule
      })

    res.status(200).json({ success: true, data: schedules })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
