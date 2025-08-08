import apiLocal from '@/lib/apiLocal'
import {
  SearchCurationRequest,
  SearchCurationResponse,
} from '@/pages/api/new/curation/search-curation'
import {
  GetCurationRequest,
  GetCurationResponse,
} from '@/pages/api/new/curation/get-curation'

export const fetchSearchCuration = async (
  payload: SearchCurationRequest,
): Promise<SearchCurationResponse> => {
  const response = await apiLocal.post<SearchCurationResponse>(
    '/api/new/curation/search-curation',
    payload,
  )

  return response.data
}

export const fetchGetCuration = async (
  payload: GetCurationRequest,
): Promise<GetCurationResponse> => {
  const response = await apiLocal.post<GetCurationResponse>(
    '/api/new/curation/get-curation',
    payload,
  )

  return response.data
}
