import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { format } from 'date-fns'

export interface UpdateCurationRequest {
  id: string
  customerName: string
  state: string
  amountAdult: number
  amountKid: number
  startDate: string
  duration: string
  packageIds: string[]
}

export interface UpdateCurationResponse {
  success: boolean
  data?: {
    message: string
  }
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', ['PUT'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const {
      customerName,
      duration,
      startDate,
      packageIds,
      amountAdult,
      amountKid,
      state,
      id,
    }: UpdateCurationRequest = req.body

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'curationId is required',
      })
    }

    // 필수 필드 검증
    if (!customerName || !duration || !startDate || !packageIds) {
      return res.status(400).json({
        success: false,
        error: 'Required fields are missing',
      })
    }

    // packageIds가 배열인지 확인
    if (!Array.isArray(packageIds) || packageIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'packageIds must be a non-empty array',
      })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) {
      throw new Error('Curations sheet not found')
    }

    const rows = await sheet.getRows()
    const curationRow = rows.find((row) => row.get('id') === id)

    if (!curationRow) {
      return res.status(404).json({
        success: false,
        error: 'Curation not found',
      })
    }

    // 큐레이션 업데이트
    curationRow.set('customerName', customerName)
    curationRow.set('duration', duration.toString())
    curationRow.set('startDate', format(new Date(startDate), 'yyyy-MM-dd'))
    curationRow.set('packageIds', JSON.stringify(packageIds))
    curationRow.set('amountAdult', amountAdult.toString())
    curationRow.set('amountKid', amountKid.toString())
    curationRow.set('state', state)
    curationRow.set('updatedAt', new Date().toISOString())

    await curationRow.save()

    res.status(200).json({
      success: true,
      data: {
        message: 'Curation updated successfully',
      },
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
