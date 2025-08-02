export interface Schedule {
  id: string
  packageId: string
  productId: string
  title: string
  day: number
  startTime: string
  duration: number
  type: string
  description: string
}

export type ScheduleType =
  | '투어'
  | '마사지'
  | '차량'
  | '식사'
  | '쇼핑'
  | '비행'
  | '숙소'
