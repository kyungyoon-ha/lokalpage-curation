import { GoogleSpreadsheet, GoogleSpreadsheetRow } from 'google-spreadsheet'
import { JWT } from 'google-auth-library'
import {
  Coupon,
  CreateCouponRequest,
  UpdateCouponRequest,
  CouponCategory,
} from '../types/coupon'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n')

const auth = new JWT({
  email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: GOOGLE_PRIVATE_KEY,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
})

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth)

export class CouponService {
  private async initDoc() {
    await doc.loadInfo()
  }

  async getAllCoupons(): Promise<Coupon[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()
    return rows.map((row) => this.rowToCoupon(row))
  }

  async getCouponById(id: string): Promise<Coupon | null> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return null
    }

    return this.rowToCoupon(row)
  }

  async listCouponByIds(ids: string[]): Promise<Coupon[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    // 빈 배열이면 빈 배열 반환
    if (!ids || ids.length === 0) {
      return []
    }

    const rows = await sheet.getRows()
    const idSet = new Set(ids)

    const filteredRows = rows.filter((row) => idSet.has(row.get('id')))

    return filteredRows.map((row) => this.rowToCoupon(row))
  }

  async createCoupon(data: CreateCouponRequest): Promise<Coupon> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const id = this.generateId()
    const now = new Date().toISOString()

    const newRow = await sheet.addRow({
      id,
      title: data.title,
      description: data.description,
      balance: data.balance.toString(),
      deposit: data.deposit.toString(),
      category: data.category,
      createdAt: now,
      updatedAt: now,
    })

    return this.rowToCoupon(newRow)
  }

  async updateCoupon(
    id: string,
    updateData: UpdateCouponRequest,
  ): Promise<Coupon> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      throw new Error('Coupon not found')
    }

    const updateFields: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    }

    if (updateData.title !== undefined) {
      updateFields.title = updateData.title
    }
    if (updateData.description !== undefined) {
      updateFields.description = updateData.description
    }
    if (updateData.balance !== undefined) {
      updateFields.balance = updateData.balance.toString()
    }
    if (updateData.deposit !== undefined) {
      updateFields.deposit = updateData.deposit.toString()
    }
    if (updateData.category !== undefined) {
      updateFields.category = updateData.category
    }

    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()
    return this.rowToCoupon(row)
  }

  async deleteCoupon(id: string): Promise<boolean> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Coupons']
    if (!sheet) {
      throw new Error('Coupons sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return false
    }

    await row.delete()
    return true
  }

  private generateId(): string {
    return `coupon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private rowToCoupon(row: GoogleSpreadsheetRow): Coupon {
    return {
      id: row.get('id') || '',
      title: row.get('title') || '',
      description: row.get('description') || '',
      balance: parseFloat(row.get('balance') || '0'),
      deposit: parseFloat(row.get('deposit') || '0'),
      category: (row.get('category') as CouponCategory) || 'CACAOTREE_COUPON',
    }
  }
}

export const couponService = new CouponService()
