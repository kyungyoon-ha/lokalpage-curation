import api from '@/lib/api'
import {
  ListProducts_ListProductsRequest,
  ListProducts_ListProductsResponse,
} from '@/protocol/proto-typescript/it/lokalpage/tour/service/admin/v1/list_products'

export const fetchListProducts = async (
  payload: ListProducts_ListProductsRequest,
): Promise<ListProducts_ListProductsResponse> => {
  const response = await api.post<ListProducts_ListProductsResponse>(
    '/list-products',
    payload,
  )
  return response.data
}
