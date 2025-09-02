import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Schedule } from '@/types/schedule'
import dayjs from 'dayjs'

export interface CreateScheduleRequest {
  packageId: string
  productId?: string
  title: string
  day: number
  startTime: string
  duration: number
  type: string
  description?: string
}

export interface CreateScheduleResponse {
  success: boolean
  data: Schedule
}

// create-schedule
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

    const data: CreateScheduleRequest = req.body

    // 필수 필드 검증
    if (
      !data.packageId ||
      !data.title ||
      !data.day ||
      !data.startTime ||
      !data.duration ||
      !data.type
    ) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing required fields' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    // ID 생성
    const id = `schedule_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const now = new Date().toISOString()

    const dayjsTime = dayjs(data.startTime, 'HH:mm')
    const formatedStartTime = dayjsTime.isValid()
      ? dayjsTime.format('HH:mm')
      : data.startTime

    // 새 행 추가
    await sheet.addRow({
      id,
      packageId: data.packageId,
      productId: data.productId || '',
      title: data.title,
      day: data.day.toString(),
      startTime: formatedStartTime,
      duration: data.duration.toString(),
      type: data.type,
      description: data.description || '',
      createdAt: now,
      updatedAt: now,
    })

    // 응답 데이터 생성
    const scheduleData = {
      id,
      packageId: data.packageId,
      productId: data.productId || '',
      title: data.title,
      day: data.day,
      startTime: formatedStartTime,
      duration: data.duration,
      type: data.type,
      description: data.description || '',
      createdAt: now,
      updatedAt: now,
    }

    res.status(201).json({ success: true, data: scheduleData })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
