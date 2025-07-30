export interface Schedule {
  id: string
  productId: string
  title: string
  day: number
  startTime: string
  duration: number
  type: string
  description: string
  amount: number
  deposit: number
  balance: number
}

export interface CreateScheduleRequest {
  productId: string
  title: string
  day: number
  startTime: string
  duration: number
  type: string
  description: string
  amount: number
  deposit: number
  balance: number
}

export interface UpdateScheduleRequest {
  productId?: string
  title?: string
  day?: number
  startTime?: string
  duration?: number
  type?: string
  description?: string
  amount?: number
  deposit?: number
  balance?: number
}

export type ScheduleType = '투어' | '마사지' | '차량' | '식사' | '쇼핑' | '비행'
