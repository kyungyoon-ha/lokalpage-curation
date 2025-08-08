import apiLocal from '@/lib/apiLocal'
import {
  ListScheduleRequest,
  ListScheduleResponse,
} from '@/pages/api/new/schedule/list-schedule'
import {
  CreateScheduleRequest,
  CreateScheduleResponse,
} from '@/pages/api/new/schedule/create-schedule'
import {
  UpdateScheduleRequest,
  UpdateScheduleResponse,
} from '@/pages/api/new/schedule/update-schedule'
import {
  DeleteScheduleRequest,
  DeleteScheduleResponse,
} from '@/pages/api/new/schedule/delete-schedule'

export const fethListSchedule = async (
  payload: ListScheduleRequest,
): Promise<ListScheduleResponse> => {
  const response = await apiLocal.post<ListScheduleResponse>(
    '/api/new/schedule/list-schedule',
    payload,
  )

  return response.data
}

export const fetchCreateSchedule = async (
  payload: CreateScheduleRequest,
): Promise<CreateScheduleResponse> => {
  const response = await apiLocal.post<CreateScheduleResponse>(
    '/api/new/schedule/create-schedule',
    payload,
  )

  return response.data
}

export const fetchUpdateSchedule = async (
  payload: UpdateScheduleRequest,
): Promise<UpdateScheduleResponse> => {
  const response = await apiLocal.put<UpdateScheduleResponse>(
    '/api/new/schedule/update-schedule',
    payload,
  )

  return response.data
}

export const fetchDeleteSchedule = async (
  payload: DeleteScheduleRequest,
): Promise<DeleteScheduleResponse> => {
  const response = await apiLocal.delete<DeleteScheduleResponse>(
    '/api/new/schedule/delete-schedule',
    { data: payload },
  )

  return response.data
}
