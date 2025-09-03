import api from '@/lib/api'
import apiFrontend from '@/lib/apiFrontend'
import {
  GetProduct_GetProductRequest,
  GetProduct_GetProductResponse,
} from '@/protocol/proto-typescript/it/lokalpage/tour/service/admin/v1/get_product'
import {
  ListProducts_ListProductsRequest,
  ListProducts_ListProductsResponse,
} from '@/protocol/proto-typescript/it/lokalpage/tour/service/frontend/v1/list_products'

export const fetchListProducts = async (
  payload: ListProducts_ListProductsRequest,
): Promise<ListProducts_ListProductsResponse> => {
  const response = await apiFrontend.post<ListProducts_ListProductsResponse>(
    '/list-products',
    payload,
  )
  return response.data
}

export const fetchGetProduct = async (
  payload: GetProduct_GetProductRequest,
): Promise<GetProduct_GetProductResponse> => {
  const response = await api.post<GetProduct_GetProductResponse>(
    '/get-product',
    payload,
  )
  return response.data
}
