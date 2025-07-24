import api from './api'
import {
  GetProductDetail_GetProductDetailRequest,
  GetProductDetail_GetProductDetailResponse,
} from '@/protocol/proto-typescript/it/lokalpage/tour/service/admin/v1/get_product_detail'

export const fetchGetProductDetail = async (
  payload: GetProductDetail_GetProductDetailRequest,
): Promise<GetProductDetail_GetProductDetailResponse> => {
  const response = await api.post<GetProductDetail_GetProductDetailResponse>(
    '/get-product-detail',
    payload,
  )
  return response.data
}
