import { Form } from 'antd'
import PackageFormBasicInfo from './PackageFormBasicInfo'
import PackageFormBasicMdReason from './PackageFormBasicMdReason'
import PackageFormBasicSubmitCreate from './PackageFormBasicSubmitCreate'
import PackageFormBasicSubmitUpdate from './PackageFormBasicSubmitUpdate'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import PackageFormBasicCoupon from './PackageFormBasicCoupon'
import { Package } from '@/types/package'

interface Props {
  packageData: Package
}

const PackageFormBasic = ({ packageData }: Props) => {
  const router = useRouter()
  const { packageId } = router.query
  const [form] = Form.useForm()

  useEffect(() => {
    if (packageData) {
      form.setFieldsValue(packageData)
    }
  }, [packageData, form])

  return (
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
  )
}

export default PackageFormBasic
