import { NextApiRequest, NextApiResponse } from 'next'
import { scheduleService } from '../../../lib/scheduleService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    switch (req.method) {
      case 'GET':
        const { ids } = req.query

        // ids 쿼리 파라미터가 있으면 listScheduleByIds 호출
        if (ids && typeof ids === 'string') {
          const scheduleIds = ids.split(',')
          const schedules = await scheduleService.listScheduleByIds(scheduleIds)
          return res.status(200).json({ data: schedules })
        }

        // ids가 없으면 모든 스케줄 조회
        const allSchedules = await scheduleService.getAllSchedules()
        return res.status(200).json({ data: allSchedules })

      case 'POST':
        const { packageId } = req.body

        // packageId가 body에 있으면 getSchedulesByPackageId 호출
        if (packageId && typeof packageId === 'string') {
          const schedules =
            await scheduleService.getSchedulesByPackageId(packageId)
          return res.status(200).json({ data: schedules })
        }

        // packageId가 없으면 새로운 스케줄 생성
        const newSchedule = await scheduleService.createSchedule(req.body)
        return res.status(201).json({ data: newSchedule })

      default:
        res.setHeader('Allow', ['GET', 'POST'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('Schedules API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
