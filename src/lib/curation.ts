import apiLocal from '@/lib/apiLocal'
import {
  SearchCurationRequest,
  SearchCurationResponse,
} from '@/pages/api/curation/search-curation'
import {
  GetCurationRequest,
  GetCurationResponse,
} from '@/pages/api/curation/get-curation'
import {
  CreateCurationRequest,
  CreateCurationResponse,
} from '@/pages/api/curation/create-curation'
import {
  DeleteCurationRequest,
  DeleteCurationResponse,
} from '@/pages/api/curation/delete-curation'
import {
  UpdateCurationRequest,
  UpdateCurationResponse,
} from '@/pages/api/curation/update-curation'

export const fetchSearchCuration = async (
  payload: SearchCurationRequest,
): Promise<SearchCurationResponse> => {
  const response = await apiLocal.post<SearchCurationResponse>(
    '/api/curation/search-curation',
    payload,
  )

  return response.data
}

export const fetchGetCuration = async (
  payload: GetCurationRequest,
): Promise<GetCurationResponse> => {
  const response = await apiLocal.post<GetCurationResponse>(
    '/api/curation/get-curation',
    payload,
  )

  return response.data
}

export const fetchCreateCuration = async (
  payload: CreateCurationRequest,
): Promise<CreateCurationResponse> => {
  const response = await apiLocal.post<CreateCurationResponse>(
    '/api/curation/create-curation',
    payload,
  )

  return response.data
}

export const fetchUpdateCuration = async (
  payload: UpdateCurationRequest,
): Promise<UpdateCurationResponse> => {
  const response = await apiLocal.post<UpdateCurationResponse>(
    '/api/curation/update-curation',
    payload,
  )
  return response.data
}

export const fetchDeleteCuration = async (
  payload: DeleteCurationRequest,
): Promise<DeleteCurationResponse> => {
  const response = await apiLocal.post<DeleteCurationResponse>(
    '/api/curation/delete-curation',
    payload,
  )

  return response.data
}
