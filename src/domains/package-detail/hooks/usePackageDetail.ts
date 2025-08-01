import { useQuery } from '@tanstack/react-query'
import { fethListSchedule } from '@/lib/schedule'
import { fetchListCoupon } from '@/lib/coupon'

interface Props {
  id: string
}

const usePackageDetail = ({ id }: Props) => {
  const getPackageQuery = useQuery({
    queryKey: ['package', id],
    queryFn: () => fetch(`/api/packages/${id}`).then((res) => res.json()),
    enabled: !!id,
  })

  const packageId = getPackageQuery.data?.data.id

  const getScheduleQuery = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  const listCouponQuery = useQuery({
    queryKey: ['list-coupon', packageId],
    queryFn: () => fetchListCoupon({ packageId }),
    enabled: !!packageId,
  })

  return { getPackageQuery, getScheduleQuery, listCouponQuery }
}

export default usePackageDetail
