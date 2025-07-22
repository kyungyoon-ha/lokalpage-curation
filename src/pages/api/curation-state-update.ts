import { curationService } from '@/lib/curationService'
import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { id, state } = req.body

  try {
    switch (req.method) {
      case 'PUT':
        const updatedCuration = await curationService.updateCurationState(
          id,
          state,
        )
        res.status(200).json({ success: true, data: updatedCuration })
        break

      default:
        res.setHeader('Allow', ['PUT'])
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
