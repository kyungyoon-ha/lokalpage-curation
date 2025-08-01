import apiLocal from '@/lib/apiLocal'
import {
  ListScheduleRequest,
  ListScheduleResponse,
} from '@/pages/api/new/shcedule/list-schedule'

export const fethListSchedule = async (
  payload: ListScheduleRequest,
): Promise<ListScheduleResponse> => {
  const response = await apiLocal.post<ListScheduleResponse>(
    '/api/new/shcedule/list-schedule',
    payload,
  )

  return response.data
}
