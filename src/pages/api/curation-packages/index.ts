import { NextApiRequest, NextApiResponse } from 'next'
import { curationPackageService } from '../../../lib/curationPackageService'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    switch (req.method) {
      case 'GET':
        const { ids, curationId, packageId } = req.query

        if (ids) {
          // ids가 문자열로 오므로 배열로 변환
          const idArray =
            typeof ids === 'string'
              ? ids.split(',')
              : Array.isArray(ids)
                ? ids
                : []
          const curationPackages =
            await curationPackageService.listCurationPackageByIds(idArray)
          return res.status(200).json({ data: curationPackages })
        } else if (packageId) {
          const curationPackages =
            await curationPackageService.getCurationPackagesByCurationAndPackageId(
              curationId as string,
              packageId as string,
            )
          return res.status(200).json({ data: curationPackages })
        } else {
          const curationPackages =
            await curationPackageService.getAllCurationPackages()
          return res.status(200).json({ data: curationPackages })
        }

      case 'POST':
        const newCurationPackage =
          await curationPackageService.createCurationPackage(req.body)
        return res.status(201).json({ data: newCurationPackage })

      default:
        res.setHeader('Allow', ['GET', 'POST'])
        return res
          .status(405)
          .json({ error: `Method ${req.method} Not Allowed` })
    }
  } catch (error) {
    console.error('CurationPackages API Error:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
}
