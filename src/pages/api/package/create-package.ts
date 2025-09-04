import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { Package } from '@/types/package'

export interface CreatePackageRequest {
  title: string
  description: string
  state?: 'active' | 'inactive' | 'draft'
  recommendReason?: string
  thumbnailUrl?: string
  couponIds?: string[]
  categorys?: string[]
  regions?: string[]
  duration?: number
  balance?: number
  deposit?: number
  createdBy?: string
}

export interface CreatePackageResponse {
  success: boolean
  data: Package
}

// create-package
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

    const data: CreatePackageRequest = req.body

    // 필수 필드 검증
    if (!data.title || !data.description || !data.categorys || !data.duration) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing required fields' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) {
      throw new Error('Packages sheet not found')
    }

    // ID 생성
    const id = `package_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const now = new Date().toISOString()

    // 새 행 추가
    await sheet.addRow({
      id,
      title: data.title,
      description: data.description,
      state: data.state || 'active',
      recommendReason: data.recommendReason || '',
      thumbnailUrl: data.thumbnailUrl || '',
      couponIds: data.couponIds ? JSON.stringify(data.couponIds) : '[]',
      categorys: data.categorys ? JSON.stringify(data.categorys) : '[]',
      regions: data.regions ? JSON.stringify(data.regions) : '[]',
      duration: data.duration?.toString() || '0',
      balance: data.balance?.toString() || '0',
      deposit: data.deposit?.toString() || '0',
      createdAt: now,
      updatedAt: now,
      createdBy: data.createdBy || '',
    })

    // 응답 데이터 생성
    const packageData = {
      id,
      title: data.title,
      description: data.description,
      state: data.state || 'active',
      recommendReason: data.recommendReason || '',
      thumbnailUrl: data.thumbnailUrl || '',
      couponIds: data.couponIds || [],
      categorys: data.categorys || [],
      regions: data.regions || [],
      duration: data.duration || 0,
      balance: data.balance || 0,
      deposit: data.deposit || 0,
      createdAt: now,
      updatedAt: now,
      createdBy: data.createdBy || '',
    }

    res.status(201).json({ success: true, data: packageData })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
