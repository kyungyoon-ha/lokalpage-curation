import { useQuery } from '@tanstack/react-query'
import { fethListSchedule } from '@/lib/schedule'
import { fetchGetPackage } from '@/lib/package'

interface Props {
  packageId: string
}

const usePackageDetail = ({ packageId }: Props) => {
  const getPackageQuery = useQuery({
    queryKey: ['get-package', packageId],
    queryFn: () => fetchGetPackage({ packageId }),
    enabled: !!packageId,
  })

  const getScheduleQuery = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  return { getPackageQuery, getScheduleQuery }
}

export default usePackageDetail
