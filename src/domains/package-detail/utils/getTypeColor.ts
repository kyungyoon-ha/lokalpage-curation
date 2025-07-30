import { ScheduleType } from '../../../types/schedule'

export const getTypeColor = (type: ScheduleType) => {
  switch (type) {
    case '투어':
      return '#90caf9'
    case '마사지':
      return '#ffe082'
    case '차량':
      return '#b2dfdb'
    case '식사':
      return '#c8e6c9'
    case '쇼핑':
      return '#f8bbd0'
    case '비행':
      return '#e3f2fd'
    default:
      return '#e3f2fd'
  }
}
