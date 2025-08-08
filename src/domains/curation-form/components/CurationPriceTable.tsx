import { Table, Card, Spin, Flex, Button } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { fetchListCurationPackage } from '@/lib/curationPackage'
import { Typography } from 'antd'
import CurationPriceTableSummary from './CurationPriceTableSummary'
import CurationPriceTableRecommend from './CurationPriceTableRecommend'
import { makeColumn } from '../utils/makeColumn'
import CurationPriceTableFormModal from './CurationPriceTableFormModal'
import useCurationPriceUpdate from '../hooks/useCurationPriceUpdate'

const { Title } = Typography

interface Props {
  curationId: string
  packageId: string
}

const CurationPriceTable = ({ curationId, packageId }: Props) => {
  const {
    isModalVisible,
    editingCurationPackage,
    isCreateMode,
    onModalCancel,
    onCreateCurationPackage,
    onEditCurationPackage,
  } = useCurationPriceUpdate()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['list-curation-package', curationId, packageId],
    queryFn: () => fetchListCurationPackage({ curationId, packageId }),
    enabled: !!curationId && !!packageId,
  })

  const columns = makeColumn(onEditCurationPackage)

  const curationPackages = data?.data || []

  if (isLoading)
    return (
      <Card style={{ display: 'flex', justifyContent: 'center' }}>
        <Spin />
      </Card>
    )
  if (isError) return <div>Error</div>

  return (
    <Card>
      <Flex justify="space-between">
        <Title level={5} style={{ marginBottom: 16 }}>
          가격 정보
        </Title>
        <Button type="primary" onClick={() => onCreateCurationPackage(null)}>
          추가하기
        </Button>
      </Flex>
      <CurationPriceTableRecommend
        packageId={packageId}
        curationPackages={curationPackages}
        onEditCurationPackage={onCreateCurationPackage}
      />
      <Table
        dataSource={curationPackages}
        columns={columns}
        rowKey="id"
        pagination={false}
        bordered
        size="small"
        style={{ marginBottom: 16 }}
      />
      <CurationPriceTableSummary curationPackages={curationPackages} />
      <CurationPriceTableFormModal
        visible={isModalVisible}
        onCancel={onModalCancel}
        curationPackage={editingCurationPackage}
        isCreate={isCreateMode}
        curationId={curationId}
        packageId={packageId}
      />
    </Card>
  )
}

export default CurationPriceTable
