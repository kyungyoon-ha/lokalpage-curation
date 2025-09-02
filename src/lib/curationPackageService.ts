import { GoogleSpreadsheet, GoogleSpreadsheetRow } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'
import {
  CurationPackage,
  CreateCurationPackageRequest,
  UpdateCurationPackageRequest,
} from '../types/curationPackage'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n')

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
})

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth)

export class CurationPackageService {
  private async initDoc() {
    await doc.loadInfo()
  }

  async getAllCurationPackages(): Promise<CurationPackage[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const rows = await sheet.getRows()
    return rows
      .filter((row) => !row.get('deletedAt')) // 삭제되지 않은 것만
      .map((row) => this.rowToCurationPackage(row))
  }

  async getCurationPackageById(id: string): Promise<CurationPackage | null> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return null
    }

    return this.rowToCurationPackage(row)
  }

  async listCurationPackageByIds(ids: string[]): Promise<CurationPackage[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    // 빈 배열이면 빈 배열 반환
    if (!ids || ids.length === 0) {
      return []
    }

    const rows = await sheet.getRows()
    const idSet = new Set(ids)

    const filteredRows = rows.filter((row) => idSet.has(row.get('id')))

    return filteredRows.map((row) => this.rowToCurationPackage(row))
  }

  async getCurationPackagesByCurationId(
    curationId: string,
  ): Promise<CurationPackage[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const rows = await sheet.getRows()
    return rows
      .filter((row) => row.get('curationId') === curationId)
      .map((row) => this.rowToCurationPackage(row))
  }

  async getCurationPackagesByCurationAndPackageId(
    curationId: string,
    packageId: string,
  ): Promise<CurationPackage[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }
    const rows = await sheet.getRows()
    return rows
      .filter(
        (row) =>
          row.get('curationId') === curationId &&
          row.get('packageId') === packageId &&
          !row.get('deletedAt'),
      )
      .map((row) => this.rowToCurationPackage(row))
  }

  async createCurationPackage(
    data: CreateCurationPackageRequest,
  ): Promise<CurationPackage> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const id = this.generateId()
    const now = new Date().toISOString()

    const newRow = await sheet.addRow({
      id,
      curationId: data.curationId,
      packageId: data.packageId,
      title: data.title,
      productId: data.productId,
      amount: data.amount.toString(),
      deposit: data.deposit.toString(),
      balance: data.balance.toString(),
      createdAt: now,
      deletedAt: '',
    })

    return this.rowToCurationPackage(newRow)
  }

  async updateCurationPackage(
    id: string,
    updateData: UpdateCurationPackageRequest,
  ): Promise<CurationPackage> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      throw new Error('CurationPackage not found')
    }

    const updateFields: Record<string, string> = {}

    if (updateData.curationId !== undefined) {
      updateFields.curationId = updateData.curationId
    }
    if (updateData.packageId !== undefined) {
      updateFields.packageId = updateData.packageId
    }
    if (updateData.title !== undefined) {
      updateFields.title = updateData.title
    }
    if (updateData.productId !== undefined) {
      updateFields.productId = updateData.productId
    }
    if (updateData.amount !== undefined) {
      updateFields.amount = updateData.amount.toString()
    }
    if (updateData.deposit !== undefined) {
      updateFields.deposit = updateData.deposit.toString()
    }
    if (updateData.balance !== undefined) {
      updateFields.balance = updateData.balance.toString()
    }

    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()
    return this.rowToCurationPackage(row)
  }

  async deleteCurationPackage(id: string): Promise<boolean> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['CurationPackage']
    if (!sheet) {
      throw new Error('CurationPackage sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return false
    }

    // Soft delete - deletedAt 필드에 현재 시간 설정
    row.set('deletedAt', new Date().toISOString())
    await row.save()
    return true
  }

  private generateId(): string {
    return `curation_package_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private rowToCurationPackage(row: GoogleSpreadsheetRow): CurationPackage {
    return {
      id: row.get('id') || '',
      curationId: row.get('curationId') || '',
      packageId: row.get('packageId') || '',
      title: row.get('title') || '',
      description: row.get('description') || '',
      productId: row.get('productId') || '',
      amount: parseFloat(row.get('amount') || '0'),
      deposit: parseFloat(row.get('deposit') || '0'),
      balance: parseFloat(row.get('balance') || '0'),
      createdAt: row.get('createdAt') || '',
      updatedAt: row.get('updatedAt') || '',
    }
  }
}

export const curationPackageService = new CurationPackageService()
