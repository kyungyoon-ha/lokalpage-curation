import apiLocal from '@/lib/apiLocal'
import {
  SearchCurationRequest,
  SearchCurationResponse,
} from '@/pages/api/new/curation/search-curation'

export const fetchSearchCuration = async (
  payload: SearchCurationRequest,
): Promise<SearchCurationResponse> => {
  const response = await apiLocal.post<SearchCurationResponse>(
    '/api/new/curation/search-curation',
    payload,
  )

  return response.data
}
