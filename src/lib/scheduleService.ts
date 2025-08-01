import { GoogleSpreadsheetRow } from 'google-spreadsheet'

import {
  Schedule,
  CreateScheduleRequest,
  UpdateScheduleRequest,
} from '../types/schedule'

import { doc } from './googleSheetAuth'

export class ScheduleService {
  private async initDoc() {
    await doc.loadInfo()
  }

  async getAllSchedules(): Promise<Schedule[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()
    return rows.map((row) => this.rowToSchedule(row))
  }

  async getScheduleById(id: string): Promise<Schedule | null> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      return null
    }

    return this.rowToSchedule(row)
  }

  async listScheduleByIds(scheduleIds: string[]): Promise<Schedule[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    if (!scheduleIds || scheduleIds.length === 0) {
      return []
    }

    const rows = await sheet.getRows()
    const schedules = rows
      .filter((row) => scheduleIds.includes(row.get('id') || ''))
      .map((row) => this.rowToSchedule(row))

    return schedules
  }

  async getSchedulesByPackageId(packageId: string): Promise<Schedule[]> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()
    const schedules = rows
      .filter((row) => row.get('packageId') === packageId)
      .map((row) => this.rowToSchedule(row))

    return schedules
  }

  async createSchedule(data: CreateScheduleRequest): Promise<Schedule> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const id = this.generateId()
    const now = new Date().toISOString()

    const newRow = await sheet.addRow({
      id,
      packageId: data.packageId,
      productId: data.productId,
      title: data.title,
      day: data.day.toString(),
      startTime: data.startTime,
      duration: data.duration.toString(),
      type: data.type,
      description: data.description,
      createdAt: now,
      updatedAt: now,
    })

    return this.rowToSchedule(newRow)
  }

  async updateSchedule(
    id: string,
    updateData: UpdateScheduleRequest,
  ): Promise<Schedule> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
    }

    const rows = await sheet.getRows()
    const row = rows.find((row) => row.get('id') === id)

    if (!row) {
      throw new Error('Schedule not found')
    }

    const updateFields: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    }

    if (updateData.packageId !== undefined) {
      updateFields.packageId = updateData.packageId
    }
    if (updateData.productId !== undefined) {
      updateFields.productId = updateData.productId
    }
    if (updateData.title !== undefined) {
      updateFields.title = updateData.title
    }
    if (updateData.day !== undefined) {
      updateFields.day = updateData.day.toString()
    }
    if (updateData.startTime !== undefined) {
      updateFields.startTime = updateData.startTime
    }
    if (updateData.duration !== undefined) {
      updateFields.duration = updateData.duration.toString()
    }
    if (updateData.type !== undefined) {
      updateFields.type = updateData.type
    }
    if (updateData.description !== undefined) {
      updateFields.description = updateData.description
    }

    Object.entries(updateFields).forEach(([key, value]) => {
      row.set(key, value)
    })

    await row.save()
    return this.rowToSchedule(row)
  }

  async deleteSchedule(id: string): Promise<boolean> {
    await this.initDoc()
    const sheet = doc.sheetsByTitle['Schedules']
    if (!sheet) {
      throw new Error('Schedules sheet not found')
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
    return `schedule_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private rowToSchedule(row: GoogleSpreadsheetRow): Schedule {
    return {
      id: row.get('id') || '',
      packageId: row.get('packageId') || '',
      productId: row.get('productId') || '',
      title: row.get('title') || '',
      day: parseInt(row.get('day') || '0'),
      startTime: row.get('startTime') || '',
      duration: parseInt(row.get('duration') || '0'),
      type: row.get('type') || '',
      description: row.get('description') || '',
    }
  }
}

export const scheduleService = new ScheduleService()
