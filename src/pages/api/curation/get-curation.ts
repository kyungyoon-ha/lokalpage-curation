import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { safeJsonParse } from '@/utils/safeJsonParse'

export interface GetCurationRequest {
  curationId: string
}

export interface GetCurationResponse {
  success: boolean
  data: Curation | null
  error?: string
}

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

    const { curationId } = req.body

    if (!curationId) {
      return res.status(400).json({
        success: false,
        error: 'curationId is required',
      })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) {
      throw new Error('Curations sheet not found')
    }

    const rows = await sheet.getRows()
    const curationRow = rows.find((row) => row.get('id') === curationId)

    if (!curationRow) {
      return res.status(404).json({
        success: false,
        error: 'Curation not found',
      })
    }

    const rawData = curationRow.toObject()
    const packageIds = safeJsonParse(rawData.packageIds, [])

    // 패키지 데이터도 조회
    const packageSheet = doc.sheetsByTitle['Packages']
    if (!packageSheet) {
      throw new Error('Packages sheet not found')
    }

    const packageRows = await packageSheet.getRows()

    // packageIds를 사용하여 해당 패키지들을 조회
    const packages = packageRows
      .filter((pkgRow) => packageIds.includes(pkgRow.get('id')))
      .filter((pkgRow) => pkgRow.get('state') === 'active')
      .map((pkgRow) => {
        const pkgRawData = pkgRow.toObject()
        return {
          ...pkgRawData,
          couponIds: safeJsonParse(pkgRawData.couponIds, []),
          categorys: safeJsonParse(pkgRawData.categorys, []),
          regions: safeJsonParse(pkgRawData.regions, []),
          duration: parseInt(pkgRawData.duration || '0'),
          balance: parseInt(pkgRawData.balance || '0'),
          deposit: parseInt(pkgRawData.deposit || '0'),
          state: pkgRawData.state,
        }
      })

    const curation = {
      ...rawData,
      packageIds: packageIds,
      packages, // 실제 패키지 객체들
      amountAdult: parseInt(rawData.amountAdult || '0'),
      amountKid: parseInt(rawData.amountKid || '0'),
    }

    res.status(200).json({
      success: true,
      data: curation,
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
