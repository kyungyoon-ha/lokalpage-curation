import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Schedule } from '@/types/schedule'
import dayjs from 'dayjs'

export interface UpdateScheduleRequest {
  id: string
  packageId?: string
  productId?: string
  title?: string
  day?: number
  startTime?: string
  duration?: number
  type?: string
  description?: string
}

export interface UpdateScheduleResponse {
  success: boolean
  data: Schedule
}

// update-schedule
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'PUT') {
      res.setHeader('Allow', ['PUT'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const { id, ...updateData }: UpdateScheduleRequest = req.body

    if (!id) {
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

    // 업데이트할 필드들
    const updateFields: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    }

    if (updateData.packageId !== undefined) {
      updateFields.packageId = updateData.packageId
    }
    if (updateData.productId !== undefined) {
      updateFields.productId = updateData.productId
    }
    if (updateData.title !== undefined) {
      updateFields.title = updateData.title
    }
    if (updateData.day !== undefined) {
      updateFields.day = updateData.day.toString()
    }
    if (updateData.startTime !== undefined) {
      const dayjsTime = dayjs(updateData.startTime, 'HH:mm')
      const formatedStartTime = dayjsTime.isValid()
        ? dayjsTime.format('HH:mm')
        : updateData.startTime
      updateFields.startTime = formatedStartTime
    }

    console.log('?', updateFields.startTime)
    if (updateData.duration !== undefined) {
      updateFields.duration = updateData.duration.toString()
    }
    if (updateData.type !== undefined) {
      updateFields.type = updateData.type
    }
    if (updateData.description !== undefined) {
      updateFields.description = updateData.description
    }

    // 행 업데이트
    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()

    // 업데이트된 데이터 반환
    const updatedData = row.toObject()
    const scheduleData = {
      ...updatedData,
      day: parseInt(updatedData.day || '0'),
      duration: parseInt(updatedData.duration || '0'),
    }

    res.status(200).json({ success: true, data: scheduleData })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
