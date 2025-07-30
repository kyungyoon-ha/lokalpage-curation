import { GoogleSpreadsheet, GoogleSpreadsheetRow } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n')

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
})

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth)

export class PackageService {
  private async initDoc() {
    await doc.loadInfo()
  }

  // Packages CRUD
  async getAllPackages(): Promise<Package[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) throw new Error('Packages sheet not found')
    const rows = await sheet.getRows()

    return rows.map((row) => this.rowToPackage(row)).reverse()
  }

  async getPackageById(id: string): Promise<Package | null> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) throw new Error('Packages sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)
    return row ? this.rowToPackage(row) : null
  }

  async createPackage(data: Package): Promise<Package> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) throw new Error('Packages sheet not found')
    const id = this.generateId()

    const newData: Package = {
      ...data,
      id,
      state: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await sheet.addRow({
      ...newData,
      scheduleIds: JSON.stringify(newData.scheduleIds),
      couponIds: JSON.stringify(newData.couponIds),
      categorys: JSON.stringify(newData.categorys),
      regions: JSON.stringify(newData.regions),
    })
    return newData
  }

  async updatePackage(
    id: string,
    updateData: UpdatePackageRequest,
  ): Promise<Package> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) throw new Error('Packages sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)
    if (!row) throw new Error('Package not found')
    Object.entries(updateData).forEach(([key, value]) => {
      if (key === 'productIds' && value) {
        row.set('productIds', JSON.stringify(value))
      } else if (key === 'couponIds' && value) {
        row.set('couponIds', JSON.stringify(value))
      } else if (key === 'categorys' && value) {
        row.set('categorys', JSON.stringify(value))
      } else if (key === 'regions' && value) {
        row.set('regions', JSON.stringify(value))
      } else if (value !== undefined) {
        row.set(key, value)
      }
    })
    await row.save()
    return this.rowToPackage(row)
  }

  async deletePackage(id: string): Promise<boolean> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Packages']
    if (!sheet) throw new Error('Packages sheet not found')
    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)
    if (!row) return false
    await row.delete()
    return true
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private rowToPackage(row: GoogleSpreadsheetRow): Package {
    // JSON 파싱을 안전하게 처리
    let scheduleIds: string[] = []
    let couponIds: string[] = []
    let categorys: Category[] = []
    let regions: Region[] = []

    const scheduleIdsStr = row.get('scheduleIds')
    const couponIdsStr = row.get('couponIds')
    const categorysStr = row.get('categorys')
    const regionsStr = row.get('regions')

    if (scheduleIdsStr.startsWith('[') && scheduleIdsStr.endsWith(']')) {
      scheduleIds = JSON.parse(scheduleIdsStr)
    } else {
      // 쉼표로 구분된 문자열인 경우
      scheduleIds = scheduleIdsStr
        .split(',')
        .map((id: string) => id.trim())
        .filter((id: string) => id !== '')
    }

    if (categorysStr.startsWith('[') && categorysStr.endsWith(']')) {
      categorys = JSON.parse(categorysStr)
    } else {
      categorys = categorysStr
        .split(',')
        .map((id: string) => id.trim())
        .filter((id: string) => id !== '')
    }

    if (couponIdsStr.startsWith('[') && couponIdsStr.endsWith(']')) {
      couponIds = JSON.parse(couponIdsStr)
    } else {
      couponIds = couponIdsStr
        .split(',')
        .map((id: string) => id.trim())
        .filter((id: string) => id !== '')
    }

    if (regionsStr && regionsStr.startsWith('[') && regionsStr.endsWith(']')) {
      regions = JSON.parse(regionsStr)
    } else {
      regions = regionsStr
        .split(',')
        .map((id: string) => id.trim())
        .filter((id: string) => id !== '')
    }

    return {
      id: row.get('id') || '',
      title: row.get('title') || '',
      description: row.get('description') || '',
      state: (row.get('state') as 'active' | 'inactive' | 'draft') || 'draft',
      recommendReason: row.get('recommendReason') || '',
      thumbnailUrl: row.get('thumbnailUrl') || '',
      scheduleIds: scheduleIds.map((id) => Number(id)),
      couponIds,
      categorys,
      regions,
      duration: row.get('duration') || 0,
      balance: row.get('balance') || 0,
      deposit: row.get('deposit') || 0,
      createdAt: row.get('createdAt') || '',
      updatedAt: row.get('updatedAt') || '',
      createdBy: row.get('createdBy') || '',
    }
  }
}

export const packageService = new PackageService()
