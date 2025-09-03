import { GoogleSpreadsheet, GoogleSpreadsheetRow } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'
import { format } from 'date-fns'
import { CreateCurationRequest } from '@/pages/api/curation/create-curation'
import { UpdateCurationRequest } from '@/pages/api/curation/update-curation'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(
  /\\n/gm,
  '\n',
)

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
})

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth)

export class CurationService {
  private async initDoc() {
    await doc.loadInfo()
  }

  // Curations CRUD
  async getAllCurations(): Promise<Curation[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const rows = await sheet.getRows()
    return rows.map((row) => this.rowToCuration(row)).reverse()
  }

  async getCurationById(id: string): Promise<Curation | null> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)
    return row ? this.rowToCuration(row) : null
  }

  async createCuration(data: string): Promise<Curation> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const id = this.generateId()

    const parsedData = JSON.parse(data) as CreateCurationRequest

    // startDate 처리 (dayjs 객체일 수 있음)
    let startDate: string
    const startDateValue = parsedData.startDate
    if (startDateValue) {
      if (typeof startDateValue === 'object' && startDateValue !== null) {
        // dayjs 객체인 경우
        startDate = format(startDateValue, 'YYYY-MM-DD')
      } else {
        // 문자열인 경우
        startDate = startDateValue as string
      }
    } else {
      startDate = new Date().toISOString().split('T')[0] // 기본값으로 오늘 날짜
    }

    const curation: Curation = {
      id,
      ...parsedData,
      startDate,
      packageIds: parsedData.packageIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      state: 'PENDING',
    }

    await sheet.addRow({
      id: curation.id,
      customerName: curation.customerName,
      amountAdult: curation.amountAdult,
      amountKid: curation.amountKid,
      startDate: format(new Date(startDate), 'yyyy-MM-dd'),
      duration: curation.duration,
      packageIds: curation.packageIds.join(','),
      createdAt: curation.createdAt,
      updatedAt: curation.updatedAt,
      state: curation.state,
    })

    return curation
  }

  async updateCuration(id: string, updateData: string): Promise<Curation> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) throw new Error('Curation not found')
    const parsedData = JSON.parse(updateData) as UpdateCurationRequest

    Object.entries(parsedData).forEach(([key, value]) => {
      if (key === 'startDate' && value) {
        // startDate 처리 (dayjs 객체일 수 있음)
        let startDate: string
        if (typeof value === 'object' && value !== null) {
          // dayjs 객체인 경우
          startDate = value.format('YYYY-MM-DD')
        } else {
          // 문자열인 경우
          startDate = value as string
        }
        row.set('startDate', format(new Date(startDate), 'yyyy-MM-dd'))
      } else if (key === 'packageIds' && value) {
        row.set('packageIds', JSON.stringify(value))
      } else if (value !== undefined) {
        row.set(key, value)
      }
    })
    await row.save()
    return this.rowToCuration(row)
  }

  async updateCurationState(id: string, state: string): Promise<Curation> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const rows = await sheet.getRows()

    const row = rows.find((row) => row.get('id') === id)
    if (!row) throw new Error('Curation not found')
    row.set('state', state)
    await row.save()
    return this.rowToCuration(row)
  }

  async deleteCuration(id: string): Promise<boolean> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Curations']
    if (!sheet) throw new Error('Curations sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)
    if (!row) return false
    await row.delete()
    return true
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private rowToCuration(row: GoogleSpreadsheetRow): Curation {
    // packageIds를 쉼표로 구분된 문자열에서 배열로 변환
    let packageIds: string[] = []
    try {
      const packageIdsStr = row.get('packageIds')
      if (packageIdsStr && packageIdsStr.trim() !== '') {
        // JSON 형식인지 확인
        if (packageIdsStr.startsWith('[') && packageIdsStr.endsWith(']')) {
          packageIds = JSON.parse(packageIdsStr)
        } else {
          // 쉼표로 구분된 문자열인 경우
          packageIds = packageIdsStr
            .split(',')
            .map((id: string) => id.trim())
            .filter((id: string) => id !== '')
        }
      }
    } catch (error) {
      console.warn('Failed to parse packageIds:', error)
      packageIds = []
    }

    return {
      id: row.get('id') || '',
      customerName: row.get('customerName') || '',
      amountAdult: parseInt(row.get('amountAdult') || '0'),
      amountKid: parseInt(row.get('amountKid') || '0'),
      startDate: row.get('startDate') || '',
      duration: row.get('duration') || '',
      packageIds,
      createdAt: row.get('createdAt') || '',
      updatedAt: row.get('updatedAt') || '',
      state: row.get('state') || 'pending',
    }
  }
}

export const curationService = new CurationService()
