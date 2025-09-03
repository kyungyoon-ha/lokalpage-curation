import { useQuery } from '@tanstack/react-query'
import { fethListSchedule } from '@/lib/schedule'
import { fetchGetPackage } from '@/lib/package'
import { fetchGetCuration } from '@/lib/curation'

interface Props {
  packageId: string
  curationId: string
}

const usePackageDetail = ({ packageId, curationId }: Props) => {
  const getPackageQuery = useQuery({
    queryKey: ['get-package', packageId],
    queryFn: () => fetchGetPackage({ packageId }),
    enabled: !!packageId,
  })

  const getCurationQuery = useQuery({
    queryKey: ['get-curation', curationId],
    queryFn: () => fetchGetCuration({ curationId }),
    enabled: !!curationId,
  })

  const getScheduleQuery = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  return { getPackageQuery, getCurationQuery, getScheduleQuery }
}

export default usePackageDetail
