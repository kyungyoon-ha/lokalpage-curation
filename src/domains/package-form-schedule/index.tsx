import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { fetchGetPackage } from '@/lib/package'
import { Flex, Form } from 'antd'
import { useEffect } from 'react'
import LoadingFullPage from '@/components/LoadingFullPage'
import { css } from '@emotion/react'
import ScheduleSlot from '@/components/ScheduleSlot'
import PackageFormScheduleTable from '@/domains/package-form-schedule/components/PackageFormScheduleTable'
import { fethListSchedule } from '@/lib/schedule'

const PackageFormSchedule = () => {
  const router = useRouter()
  const packageId = router.query.packageId as string

  const [form] = Form.useForm()

  const getPackageQuery = useQuery({
    queryKey: ['get-package', packageId],
    queryFn: () => fetchGetPackage({ packageId }),
    enabled: !!packageId,
  })

  const listScheduleQuery = useQuery({
    queryKey: ['list-schedule', packageId],
    queryFn: () => fethListSchedule({ packageId }),
    enabled: !!packageId,
  })

  const packageData = getPackageQuery.data?.data
  const schedules = listScheduleQuery.data?.data

  useEffect(() => {
    if (packageData) {
      form.setFieldsValue(packageData)
    }
  }, [packageData, form])

  if (getPackageQuery.isLoading || listScheduleQuery.isLoading)
    return <LoadingFullPage />
  if (getPackageQuery.isError || listScheduleQuery.isError)
    return <div>Error</div>

  return (
    <Flex vertical gap={32} css={WrapperCSS}>
      <ScheduleSlot
        totalDays={packageData?.duration}
        schedules={schedules}
        isEditable
      />
      <PackageFormScheduleTable schedules={schedules} />
    </Flex>
  )
}

export default PackageFormSchedule

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
