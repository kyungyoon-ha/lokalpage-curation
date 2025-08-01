import apiLocal from '@/lib/apiLocal'
import {
  GetPackageRequest,
  GetPackageResponse,
} from '@/pages/api/new/package/get-package'
import {
  SearchPackageRequest,
  SearchPackageResponse,
} from '@/pages/api/new/package/search-package'
import {
  ListPackageRequest,
  ListPackageResponse,
} from '@/pages/api/new/package/list-package'
import {
  CreatePackageRequest,
  CreatePackageResponse,
} from '@/pages/api/new/package/create-package'
import {
  UpdatePackageRequest,
  UpdatePackageResponse,
} from '@/pages/api/new/package/update-package'
import {
  DeletePackageRequest,
  DeletePackageResponse,
} from '@/pages/api/new/package/delete-package'

export const fetchGetPackage = async (
  payload: GetPackageRequest,
): Promise<GetPackageResponse> => {
  const response = await apiLocal.post<GetPackageResponse>(
    '/api/new/package/get-package',
    payload,
  )

  return response.data
}

export const fetchSearchPackage = async (
  payload: SearchPackageRequest,
): Promise<SearchPackageResponse> => {
  const response = await apiLocal.post<SearchPackageResponse>(
    '/api/new/package/search-package',
    payload,
  )

  return response.data
}

export const fetchListPackage = async (
  payload: ListPackageRequest,
): Promise<ListPackageResponse> => {
  const response = await apiLocal.post<ListPackageResponse>(
    '/api/new/package/list-package',
    payload,
  )

  return response.data
}

export const fetchCreatePackage = async (
  payload: CreatePackageRequest,
): Promise<CreatePackageResponse> => {
  const response = await apiLocal.post<CreatePackageResponse>(
    '/api/new/package/create-package',
    payload,
  )

  return response.data
}

export const fetchUpdatePackage = async (
  payload: UpdatePackageRequest,
): Promise<UpdatePackageResponse> => {
  const response = await apiLocal.put<UpdatePackageResponse>(
    '/api/new/package/update-package',
    payload,
  )

  return response.data
}

export const fetchDeletePackage = async (
  payload: DeletePackageRequest,
): Promise<DeletePackageResponse> => {
  const response = await apiLocal.delete<DeletePackageResponse>(
    '/api/new/package/delete-package',
    { data: payload },
  )

  return response.data
}
