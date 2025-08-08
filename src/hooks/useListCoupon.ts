import { useQuery } from '@tanstack/react-query'
import { fetchListCoupon } from '@/lib/coupon'
import { listToObjectByKey } from '@/utils/listToObjectByKey'

const useListCoupon = ({ couponIds }: { couponIds: string[] }) => {
  const listCouponQuery = useQuery({
    queryKey: ['list-coupon', couponIds],
    queryFn: () => fetchListCoupon({ couponIds }),
    enabled: couponIds.length > 0,
  })

  const listCouponMap = listCouponQuery.data
    ? listToObjectByKey(listCouponQuery.data.data, 'id')
    : {}

  return {
    listCouponQuery,
    listCouponMap,
  }
}

export default useListCoupon
