import apiLocal from '@/lib/apiLocal'
import {
  ListCurationPackageRequest,
  ListCurationPackageResponse,
} from '@/pages/api/new/curation-package/list-curation-package'

export const fetchListCurationPackage = async (
  payload: ListCurationPackageRequest,
): Promise<ListCurationPackageResponse> => {
  const response = await apiLocal.post<ListCurationPackageResponse>(
    '/api/new/curation-package/list-curation-package',
    payload,
  )

  return response.data
}
