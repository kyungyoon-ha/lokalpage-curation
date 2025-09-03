import { NextApiRequest, NextApiResponse } from 'next'
import { doc } from '@/lib/googleSheetAuth'
import { safeJsonParse } from '@/utils/safeJsonParse'

export interface SearchCurationRequest {
  page?: number
  size?: number
  query?: {
    customerName?: string
    state?: string
    startDate?: string
  }
}

export interface SearchCurationResponse {
  success: boolean
  data: Curation[]
  total: number
  page: number
  size: number
  totalPages: number
}

// search-curation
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
    const { customerName = '', state = '', startDate = '' } = query

    // 페이지네이션 유효성 검사
    if (page < 1 || size < 1 || size > 100) {
      return res
        .status(400)
        .json({ success: false, error: 'Invalid pagination parameters' })
    }

    await doc.loadInfo()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) {
      throw new Error('Curations sheet not found')
    }

    const rows = await sheet.getRows()

    // 패키지 데이터도 조회
    const packageSheet = doc.sheetsByTitle['Packages']
    if (!packageSheet) {
      throw new Error('Packages sheet not found')
    }

    const packageRows = await packageSheet.getRows()

    // 모든 큐레이션 데이터 변환
    let allCurations = rows.map((row) => {
      const rawData = row.toObject()
      const packageIds = safeJsonParse(rawData.packageIds, [])
      // packageIds를 사용하여 해당 패키지들을 조회
      const packages = packageRows
        .filter((pkgRow) => packageIds?.includes(pkgRow.get('id')))
        .filter((pkgRow) => pkgRow.get('state') === 'active')
        .map((pkgRow) => {
          const pkgRawData = pkgRow.toObject()
          return {
            ...pkgRawData,
            categorys: safeJsonParse(pkgRawData.categorys, []),
            regions: safeJsonParse(pkgRawData.regions, []),
            duration: parseInt(pkgRawData.duration || '0'),
            balance: parseInt(pkgRawData.balance || '0'),
            deposit: parseInt(pkgRawData.deposit || '0'),
            state: pkgRawData.state,
          }
        })

      return {
        ...rawData,
        packageIds: packageIds,
        packages,
        amountAdult: parseInt(rawData.amountAdult || '0'),
        amountKid: parseInt(rawData.amountKid || '0'),
        state: rawData.state,
      }
    })

    // DELETED 상태인 큐레이션 제외
    allCurations = allCurations.filter(
      (curation) => curation.state !== 'DELETED',
    )

    // 검색 필터링
    if (customerName.trim() || state.trim() || startDate.trim()) {
      allCurations = allCurations.filter((curation) => {
        const curation_ = curation as unknown as Curation
        const customerNameMatch =
          !customerName.trim() ||
          curation_.customerName
            ?.toLowerCase()
            .includes(customerName.toLowerCase().trim())
        const stateMatch = !state.trim() || curation_.state === state.trim()
        const startDateMatch =
          !startDate.trim() || curation_.startDate === startDate.trim()

        return customerNameMatch && stateMatch && startDateMatch
      })
    }

    // 최신 순으로 정렬 (reverse)
    allCurations = allCurations.reverse()

    const total = allCurations.length
    const totalPages = Math.ceil(total / size)
    const startIndex = (page - 1) * size
    const endIndex = startIndex + size

    // 페이지네이션 적용
    const curations = allCurations.slice(startIndex, endIndex)

    res.status(200).json({
      success: true,
      data: curations,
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
