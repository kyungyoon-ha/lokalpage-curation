import apiLocal from '@/lib/apiLocal'
import {
  ListCurationPackageRequest,
  ListCurationPackageResponse,
} from '@/pages/api/new/curation-package/list-curation-package'
import {
  CreateCurationPackageRequest,
  CreateCurationPackageResponse,
} from '@/pages/api/new/curation-package/create-curation-package'
import {
  UpdateCurationPackageRequest,
  UpdateCurationPackageResponse,
} from '@/pages/api/new/curation-package/update-curation-package'
import {
  DeleteCurationPackageRequest,
  DeleteCurationPackageResponse,
} from '@/pages/api/new/curation-package/delete-curation-package'

// list-curation-package
export const fetchListCurationPackage = async (
  payload: ListCurationPackageRequest,
): Promise<ListCurationPackageResponse> => {
  const response = await apiLocal.post<ListCurationPackageResponse>(
    '/api/new/curation-package/list-curation-package',
    payload,
  )

  return response.data
}

// create-curation-package
export const fetchCreateCurationPackage = async (
  payload: CreateCurationPackageRequest,
): Promise<CreateCurationPackageResponse> => {
  const response = await apiLocal.post<CreateCurationPackageResponse>(
    '/api/new/curation-package/create-curation-package',
    payload,
  )
  return response.data
}

// update-curation-package
export const fetchUpdateCurationPackage = async (
  payload: UpdateCurationPackageRequest,
): Promise<UpdateCurationPackageResponse> => {
  const response = await apiLocal.put<UpdateCurationPackageResponse>(
    '/api/new/curation-package/update-curation-package',
    payload,
  )
  return response.data
}

// delete-curation-package
export const fetchDeleteCurationPackage = async (
  payload: DeleteCurationPackageRequest,
): Promise<DeleteCurationPackageResponse> => {
  const response = await apiLocal.delete<DeleteCurationPackageResponse>(
    '/api/new/curation-package/delete-curation-package',
    { data: payload },
  )
  return response.data
}
