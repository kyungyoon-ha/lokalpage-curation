import apiLocal from '@/lib/apiLocal'
import {
  ListScheduleRequest,
  ListScheduleResponse,
} from '@/pages/api/schedule/list-schedule'
import {
  CreateScheduleRequest,
  CreateScheduleResponse,
} from '@/pages/api/schedule/create-schedule'
import {
  UpdateScheduleRequest,
  UpdateScheduleResponse,
} from '@/pages/api/schedule/update-schedule'
import {
  DeleteScheduleRequest,
  DeleteScheduleResponse,
} from '@/pages/api/schedule/delete-schedule'

export const fethListSchedule = async (
  payload: ListScheduleRequest,
): Promise<ListScheduleResponse> => {
  const response = await apiLocal.post<ListScheduleResponse>(
    '/api/schedule/list-schedule',
    payload,
  )

  return response.data
}

export const fetchCreateSchedule = async (
  payload: CreateScheduleRequest,
): Promise<CreateScheduleResponse> => {
  const response = await apiLocal.post<CreateScheduleResponse>(
    '/api/schedule/create-schedule',
    payload,
  )

  return response.data
}

export const fetchUpdateSchedule = async (
  payload: UpdateScheduleRequest,
): Promise<UpdateScheduleResponse> => {
  const response = await apiLocal.put<UpdateScheduleResponse>(
    '/api/schedule/update-schedule',
    payload,
  )

  return response.data
}

export const fetchDeleteSchedule = async (
  payload: DeleteScheduleRequest,
): Promise<DeleteScheduleResponse> => {
  const response = await apiLocal.delete<DeleteScheduleResponse>(
    '/api/schedule/delete-schedule',
    { data: payload },
  )

  return response.data
}
