import { NextApiRequest, NextApiResponse } from 'next'
import { curationService } from '../../../lib/curationService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Curation | Curation[]>>,
) {
  try {
    switch (req.method) {
      case 'GET':
        const curations = await curationService.getAllCurations()
        res.status(200).json({ success: true, data: curations })
        break

      case 'POST':
        const newCuration = await curationService.createCuration(
          JSON.stringify(req.body),
        )
        res.status(201).json({ success: true, data: newCuration })
        break

      default:
        res.setHeader('Allow', ['GET', 'POST'])
        res.status(405).json({ success: false, error: 'Method not allowed' })
    }
  } catch (error) {
    console.error('API Error:', error)

    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
