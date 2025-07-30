export interface Schedule {
  id: string
  packageId: string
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
  packageId: string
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
  packageId?: string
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
