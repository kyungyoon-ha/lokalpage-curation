import { useQuery } from '@tanstack/react-query'

interface Props {
  id: string
}

const usePackageDetail = ({ id }: Props) => {
  const getPackageQuery = useQuery({
    queryKey: ['package', id],
    queryFn: () =>
      fetch(`http://localhost:3000/api/packages/${id}`).then((res) =>
        res.json(),
      ),
    enabled: !!id,
  })

  const scheduleIds = getPackageQuery.data?.data.scheduleIds || []

  const getScheduleQuery = useQuery({
    queryKey: ['schedule', scheduleIds],
    queryFn: () =>
      fetch(
        `http://localhost:3000/api/schedules?ids=${scheduleIds.join(',')}`,
      ).then((res) => res.json()),
    enabled: !!id,
  })

  const couponIds = getPackageQuery.data?.data.couponIds || []

  const listCouponQuery = useQuery({
    queryKey: ['coupons', couponIds],
    queryFn: () =>
      fetch(
        `http://localhost:3000/api/coupons?ids=${couponIds.join(',')}`,
      ).then((res) => res.json()),
    enabled: !!couponIds.length,
  })

  return { getPackageQuery, getScheduleQuery, listCouponQuery }
}

export default usePackageDetail
