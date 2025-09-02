import apiLocal from '@/lib/apiLocal'
import {
  ListCouponRequest,
  ListCouponResponse,
} from '@/pages/api/coupon/list-coupon'
import {
  SearchCouponRequest,
  SearchCouponResponse,
} from '@/pages/api/coupon/search-coupon'
import {
  CreateCouponResponse,
  CreateCouponRequest,
} from '@/pages/api/coupon/create-coupon'
import {
  UpdateCouponResponse,
  UpdateCouponRequest,
} from '@/pages/api/coupon/update-coupon'
import {
  DeleteCouponRequest,
  DeleteCouponResponse,
} from '@/pages/api/coupon/delete-coupon'

export const fetchListCoupon = async (
  payload: ListCouponRequest,
): Promise<ListCouponResponse> => {
  const response = await apiLocal.post<ListCouponResponse>(
    '/api/coupon/list-coupon',
    payload,
  )

  return response.data
}

export const fetchSearchCoupon = async (
  payload: SearchCouponRequest,
): Promise<SearchCouponResponse> => {
  const response = await apiLocal.post<SearchCouponResponse>(
    '/api/coupon/search-coupon',
    payload,
  )

  return response.data
}

export const fetchCreateCoupon = async (
  payload: CreateCouponRequest,
): Promise<CreateCouponResponse> => {
  const response = await apiLocal.post<CreateCouponResponse>(
    '/api/coupon/create-coupon',
    payload,
  )

  return response.data
}

export const fetchUpdateCoupon = async (
  id: string,
  payload: UpdateCouponRequest,
): Promise<UpdateCouponResponse> => {
  const response = await apiLocal.put<UpdateCouponResponse>(
    '/api/coupon/update-coupon',
    { id, ...payload },
  )

  return response.data
}

export const fetchDeleteCoupon = async (
  payload: DeleteCouponRequest,
): Promise<DeleteCouponResponse> => {
  const response = await apiLocal.delete<DeleteCouponResponse>(
    '/api/coupon/delete-coupon',
    { data: payload },
  )

  return response.data
}
