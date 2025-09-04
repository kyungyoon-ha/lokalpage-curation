import { fetchListProductsAdmin } from '@/lib/product'
import { listToObjectByKey } from '@/utils/listToObjectByKey'
import { useQuery } from '@tanstack/react-query'

interface Props {
  productIds: number[]
  enabled?: boolean
}

const useListProducts = ({ productIds, enabled = true }: Props) => {
  const MAX_NUMBER_IDS = 20

  // productIds가 비어있으면 [[]] 를, 그렇지 않으면 청크 분할
  const chunkedPurchaseIds =
    productIds.length > 0
      ? productIds.reduce((resultArray, item, index) => {
          const chunkIndex = Math.floor(index / MAX_NUMBER_IDS)
          if (!resultArray[chunkIndex]) {
            resultArray[chunkIndex] = []
          }
          resultArray[chunkIndex].push(item)
          return resultArray
        }, [] as number[][])
      : [[]]

  const listProductsQuery = useQuery({
    queryKey: ['list-products', productIds],
    queryFn: async () => {
      const results = await Promise.all(
        chunkedPurchaseIds.map((chunk) =>
          fetchListProductsAdmin({ productIds: chunk }),
        ),
      )

      return results.flatMap((res) => res.products || [])
    },
    enabled, // 항상 실행하도록 enabled 조건은 그대로 사용
  })

  const listProductsMap = listProductsQuery.data
    ? listToObjectByKey(listProductsQuery.data, 'id')
    : {}

  return {
    listProductsQuery: {
      ...listProductsQuery,
      isPending: enabled && listProductsQuery.isPending,
    },
    listProductsMap,
  }
}

export default useListProducts
