import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { css } from '@emotion/react'
import { useQuery } from '@tanstack/react-query'
import LoadingFullPage from '@/components/LoadingFullPage'
import { Flex, Form } from 'antd'
import { fetchGetPackage } from '@/lib/package'
import PackageFormBasicInfo from '@/domains/package-form-basic/components/PackageFormBasicInfo'
import PackageFormBasicMdReason from '@/domains/package-form-basic/components/PackageFormBasicMdReason'
import PackageFormBasicCoupon from '@/domains/package-form-basic/components/PackageFormBasicCoupon'
import PackageFormBasicSubmitUpdate from '@/domains/package-form-basic/components/PackageFormBasicSubmitUpdate'
import PackageFormBasicSubmitCreate from '@/domains/package-form-basic/components/PackageFormBasicSubmitCreate'

const PackageFormBasic: React.FC = () => {
  const router = useRouter()
  const packageId = router.query.packageId as string

  const [form] = Form.useForm()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['get-package', packageId],
    queryFn: () => fetchGetPackage({ packageId }),
    enabled: !!packageId,
  })

  const packageData = data?.data

  useEffect(() => {
    if (packageData) {
      form.setFieldsValue(packageData)
    }
  }, [packageData, form])

  if (isLoading) return <LoadingFullPage />
  if (isError) return <div>Error</div>

  return (
    <Flex vertical gap={32} css={WrapperCSS}>
      <Form form={form} layout="vertical" style={{ width: '100%' }}>
        <PackageFormBasicInfo />
        <PackageFormBasicMdReason />
        <PackageFormBasicCoupon />
        <Form.Item>
          {packageId ? (
            <PackageFormBasicSubmitUpdate
              form={form}
              packageId={packageId as string}
            />
          ) : (
            <PackageFormBasicSubmitCreate form={form} />
          )}
        </Form.Item>
      </Form>
    </Flex>
  )
}

export default PackageFormBasic

const WrapperCSS = css`
  max-width: 1000px;
  margin: 32px auto;
  gap: 32px;
`
