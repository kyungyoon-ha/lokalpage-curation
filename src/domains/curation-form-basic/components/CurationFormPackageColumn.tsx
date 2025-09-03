import { Package } from '@/types/package'
import formatCategory from '@/utils/formatCategory'
import formatRegion from '@/utils/formatRegion'
import { MinusOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Checkbox, Flex, Space, Tag } from 'antd'

interface Props {
  packageIds: string[]
  setPackageIds: (ids: string[]) => void
}

const CurationFormPackageColumn = ({ packageIds, setPackageIds }: Props) => {
  const handleAddPackage = (packageId: string) => {
    if (!packageIds.includes(packageId)) {
      setPackageIds([...packageIds, packageId])
    }
  }

  const handleRemovePackage = (packageId: string) => {
    setPackageIds(packageIds.filter((id) => id !== packageId))
  }

  return [
    {
      title: '선택',
      key: 'select',
      render: (_: unknown, record: Package) => (
        <Checkbox
          checked={packageIds.includes(record.id)}
          onChange={(e) => {
            if (e.target.checked) {
              handleAddPackage(record.id)
            } else {
              handleRemovePackage(record.id)
            }
          }}
        />
      ),
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => (
        <div style={{ fontWeight: 'bold', marginBottom: 4 }}>{text}</div>
      ),
    },
    {
      title: 'Categories',
      dataIndex: 'categorys',
      key: 'categorys',
      render: (categorys: string[]) => (
        <Flex>
          {categorys.map((cat, index) => (
            <Tag key={index} color="blue">
              {formatCategory(cat as Category).label}
            </Tag>
          ))}
        </Flex>
      ),
    },
    {
      title: 'Regions',
      dataIndex: 'regions',
      key: 'regions',
      render: (regions: string[]) => (
        <Flex>
          {regions.map((region, index) => (
            <Tag key={index} color="green">
              {formatRegion(region as Region).label}
            </Tag>
          ))}
        </Flex>
      ),
    },
    {
      title: 'Duration',
      dataIndex: 'duration',
      key: 'duration',
      render: (duration: number) => `${duration}일`,
    },
    {
      title: 'State',
      dataIndex: 'state',
      key: 'state',
      render: (state: string) => (
        <Tag
          color={
            state === 'active'
              ? 'green'
              : state === 'inactive'
                ? 'red'
                : 'orange'
          }
        >
          {state}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: Package) => (
        <Space>
          {packageIds.includes(record.id) ? (
            <Button
              type="primary"
              danger
              size="small"
              icon={<MinusOutlined />}
              onClick={() => handleRemovePackage(record.id)}
            >
              제거
            </Button>
          ) : (
            <Button
              type="primary"
              size="small"
              icon={<PlusOutlined />}
              onClick={() => handleAddPackage(record.id)}
            >
              추가
            </Button>
          )}
        </Space>
      ),
    },
  ]
}

export default CurationFormPackageColumn
