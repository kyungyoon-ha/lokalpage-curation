import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { format } from 'date-fns'

export interface CreateCurationRequest {
  customerName: string
  startDate: string
  duration: string
  packageIds: string[]
  amountAdult: number
  amountKid: number
  state: CurationState
}

export interface CreateCurationResponse {
  success: boolean
  data?: {
    id: string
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
      res.setHeader('Allow', ['POST'])
      return res.status(405).json({
        success: false,
        error: `Method ${req.method} Not Allowed`,
      })
    }

    const {
      customerName,
      startDate,
      duration,
      packageIds,
      amountAdult,
      amountKid,
    }: CreateCurationRequest = req.body

    // 필수 필드 검증
    if (!customerName || !startDate || !duration || !packageIds) {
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

    // 고유 ID 생성 (현재 시간 기반)
    const uniqueId = `curation_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // 새 행 추가
    await sheet.addRow({
      id: uniqueId,
      customerName,
      startDate: format(new Date(startDate), 'yyyy-MM-dd'),
      duration,
      packageIds: JSON.stringify(packageIds),
      amountAdult: amountAdult.toString(),
      amountKid: amountKid.toString(),
      state: 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    res.status(201).json({
      success: true,
      data: {
        id: uniqueId,
        message: 'Curation created successfully',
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
