import { NextApiRequest, NextApiResponse } from 'next'
import { scheduleService } from '../../../lib/scheduleService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    switch (req.method) {
      case 'GET':
        const schedules = await scheduleService.getAllSchedules()
        return res.status(200).json({ data: schedules })

      case 'POST':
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
