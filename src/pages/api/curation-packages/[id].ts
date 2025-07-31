import { NextApiRequest, NextApiResponse } from 'next'
import { curationPackageService } from '../../../lib/curationPackageService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { id } = req.query

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Invalid ID' })
    }

    switch (req.method) {
      case 'GET':
        const curationPackage =
          await curationPackageService.getCurationPackageById(id)
        if (!curationPackage) {
          return res.status(404).json({ error: 'CurationPackage not found' })
        }
        return res.status(200).json({ data: curationPackage })

      case 'PUT':
        const updatedCurationPackage =
          await curationPackageService.updateCurationPackage(id, req.body)
        return res.status(200).json({ data: updatedCurationPackage })

      case 'DELETE':
        const deleted = await curationPackageService.deleteCurationPackage(id)
        if (!deleted) {
          return res.status(404).json({ error: 'CurationPackage not found' })
        }
        return res
          .status(200)
          .json({ message: 'CurationPackage deleted successfully' })

      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('CurationPackage API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
