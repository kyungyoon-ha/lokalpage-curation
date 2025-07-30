import { NextApiRequest, NextApiResponse } from 'next'
import { scheduleService } from '../../../lib/scheduleService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { id } = req.query

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid schedule ID' })
  }

  try {
    switch (req.method) {
      case 'GET':
        const schedule = await scheduleService.getScheduleById(id)
        if (!schedule) {
          return res.status(404).json({ error: 'Schedule not found' })
        }
        return res.status(200).json({ data: schedule })

      case 'PUT':
        const updatedSchedule = await scheduleService.updateSchedule(
          id,
          req.body,
        )
        return res.status(200).json({ data: updatedSchedule })

      case 'DELETE':
        const deleted = await scheduleService.deleteSchedule(id)
        if (!deleted) {
          return res.status(404).json({ error: 'Schedule not found' })
        }
        return res.status(200).json({ data: true })

      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('Schedule API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
