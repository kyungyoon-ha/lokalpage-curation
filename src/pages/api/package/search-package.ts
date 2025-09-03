import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { safeJsonParse } from '@/utils/safeJsonParse'
import { Package } from '@/types/package'

export interface SearchPackageRequest {
  page?: number
  size?: number
  query?: {
    title?: string
    categorys?: string[]
    duration?: number
    regions?: string[]
  }
}

export interface SearchPackageResponse {
  success: boolean
  data: Package[]
  total: number
  page: number
  size: number
  totalPages: number
}

// search-package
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

    const { page = 1, size = 10, query = {} } = req.body
    const { title = '', categorys = [], duration = 0, regions = [] } = query

    // 페이지네이션 유효성 검사
    if (page < 1 || size < 1 || size > 100) {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid pagination parameters' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) {
      throw new Error('Packages sheet not found')
    }

    const rows = await sheet.getRows()

    // 모든 패키지 데이터 변환
    let allPackages = rows.map((row) => {
      const rawData = row.toObject()
      return {
        ...rawData,
        couponIds: safeJsonParse(rawData.couponIds, []),
        categorys: safeJsonParse(rawData.categorys, []),
        regions: safeJsonParse(rawData.regions, []),
        duration: parseInt(rawData.duration || '0'),
        balance: parseInt(rawData.balance || '0'),
        deposit: parseInt(rawData.deposit || '0'),
        state: rawData.state,
      }
    })

    // 검색 필터링 (title, state 별도 검색)
    if (
      title.trim() ||
      categorys.length > 0 ||
      duration > 0 ||
      regions.length > 0
    ) {
      allPackages = allPackages.filter((package_) => {
        const pkg = package_ as unknown as Package
        const titleMatch =
          !title.trim() ||
          pkg.title?.toLowerCase().includes(title.toLowerCase().trim())
        const categorysMatch =
          categorys.length === 0 ||
          categorys.some((category) => pkg.categorys.includes(category))
        const durationMatch = duration === 0 || pkg.duration === duration
        const regionsMatch =
          regions.length === 0 ||
          regions.some((region) => pkg.regions.includes(region))
        return titleMatch && categorysMatch && durationMatch && regionsMatch
      })
    }

    allPackages = allPackages.filter((pkg) => pkg.state === 'active')
    // 최신 순으로 정렬 (reverse)
    allPackages = allPackages.reverse()

    const total = allPackages.length
    const totalPages = Math.ceil(total / size)
    const startIndex = (page - 1) * size
    const endIndex = startIndex + size

    // 페이지네이션 적용
    const packages = allPackages.slice(startIndex, endIndex)

    res.status(200).json({
      success: true,
      data: packages,
      total,
      page,
      size,
      totalPages,
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    })
  }
}
