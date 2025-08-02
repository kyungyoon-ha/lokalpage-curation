import apiLocal from '@/lib/apiLocal'
import {
  SearchCouponRequest,
  SearchCouponResponse,
} from '@/pages/api/new/coupon/search-coupon'
import {
  CreateCouponResponse,
  CreateCouponRequest,
} from '@/pages/api/new/coupon/create-coupon'
import {
  UpdateCouponResponse,
  UpdateCouponRequest,
} from '@/pages/api/new/coupon/update-coupon'
import {
  DeleteCouponRequest,
  DeleteCouponResponse,
} from '@/pages/api/new/coupon/delete-coupon'

export const fetchSearchCoupon = async (
  payload: SearchCouponRequest,
): Promise<SearchCouponResponse> => {
  const response = await apiLocal.post<SearchCouponResponse>(
    '/api/new/coupon/search-coupon',
    payload,
  )

  return response.data
}

export const fetchCreateCoupon = async (
  payload: CreateCouponRequest,
): Promise<CreateCouponResponse> => {
  const response = await apiLocal.post<CreateCouponResponse>(
    '/api/new/coupon/create-coupon',
    payload,
  )

  return response.data
}

export const fetchUpdateCoupon = async (
  id: string,
  payload: UpdateCouponRequest,
): Promise<UpdateCouponResponse> => {
  const response = await apiLocal.put<UpdateCouponResponse>(
    '/api/new/coupon/update-coupon',
    { id, ...payload },
  )

  return response.data
}

export const fetchDeleteCoupon = async (
  payload: DeleteCouponRequest,
): Promise<DeleteCouponResponse> => {
  const response = await apiLocal.delete<DeleteCouponResponse>(
    '/api/new/coupon/delete-coupon',
    { data: payload },
  )

  return response.data
}
