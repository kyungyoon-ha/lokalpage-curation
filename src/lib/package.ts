import apiLocal from '@/lib/apiLocal'
import {
  GetPackageRequest,
  GetPackageResponse,
} from '@/pages/api/package/get-package'
import {
  SearchPackageRequest,
  SearchPackageResponse,
} from '@/pages/api/package/search-package'
import {
  ListPackageRequest,
  ListPackageResponse,
} from '@/pages/api/package/list-package'
import {
  CreatePackageRequest,
  CreatePackageResponse,
} from '@/pages/api/package/create-package'
import {
  UpdatePackageRequest,
  UpdatePackageResponse,
} from '@/pages/api/package/update-package'
import {
  DeletePackageRequest,
  DeletePackageResponse,
} from '@/pages/api/package/delete-package'

export const fetchGetPackage = async (
  payload: GetPackageRequest,
): Promise<GetPackageResponse> => {
  const response = await apiLocal.post<GetPackageResponse>(
    '/api/package/get-package',
    payload,
  )

  return response.data
}

export const fetchSearchPackage = async (
  payload: SearchPackageRequest,
): Promise<SearchPackageResponse> => {
  const response = await apiLocal.post<SearchPackageResponse>(
    '/api/package/search-package',
    payload,
  )

  return response.data
}

export const fetchListPackage = async (
  payload: ListPackageRequest,
): Promise<ListPackageResponse> => {
  const response = await apiLocal.post<ListPackageResponse>(
    '/api/package/list-package',
    payload,
  )

  return response.data
}

export const fetchCreatePackage = async (
  payload: CreatePackageRequest,
): Promise<CreatePackageResponse> => {
  const response = await apiLocal.post<CreatePackageResponse>(
    '/api/package/create-package',
    payload,
  )

  return response.data
}

export const fetchUpdatePackage = async (
  payload: UpdatePackageRequest,
): Promise<UpdatePackageResponse> => {
  const response = await apiLocal.put<UpdatePackageResponse>(
    '/api/package/update-package',
    payload,
  )

  return response.data
}

export const fetchDeletePackage = async (
  payload: DeletePackageRequest,
): Promise<DeletePackageResponse> => {
  const response = await apiLocal.delete<DeletePackageResponse>(
    '/api/package/delete-package',
    { data: payload },
  )

  return response.data
}
