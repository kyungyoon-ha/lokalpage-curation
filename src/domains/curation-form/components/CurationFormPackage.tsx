import { Transfer, Spin } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { fetchListPackage } from '@/lib/package'
import { Package } from '@/types/package'

interface TransferItem {
  key: string
  title: string
  description: string
}

const CurationFormPackage = ({
  packageIds,
  setPackageIds,
}: {
  packageIds: string[]
  setPackageIds: (keys: string[]) => void
}) => {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  const { data, isLoading, isError } = useQuery({
    queryKey: ['list-package'],
    queryFn: () => fetchListPackage({ packageIds: [] }),
  })

  const packages = data?.data

  if (isLoading) return <Spin size="large" />
  if (isError) return <div>데이터를 불러올 수 없습니다.</div>
  if (!packages) return <div>패키지가 없습니다.</div>

  // Transfer 컴포넌트용 데이터 변환
  const transferData: TransferItem[] = packages.map((pkg: Package) => ({
    key: pkg.id,
    title: `${pkg.title} (${pkg.categorys.join(', ')})`,
    description: pkg.description,
  }))

  const handleChange = (nextTargetKeys: string[]) => {
    setPackageIds(nextTargetKeys)
  }

  const handleSelectChange = (
    sourceSelectedKeys: string[],
    targetSelectedKeys: string[],
  ) => {
    setSelectedKeys([...sourceSelectedKeys, ...targetSelectedKeys])
  }

  return (
    <div style={{ width: '100%' }}>
      <h3>패키지 선택</h3>
      <Transfer
        dataSource={transferData}
        titles={['사용 가능한 패키지', '선택된 패키지']}
        targetKeys={packageIds}
        selectedKeys={selectedKeys}
        onChange={handleChange}
        onSelectChange={handleSelectChange}
        render={(item) => item.title}
        listStyle={{
          width: 350,
          height: 400,
        }}
        showSearch
        filterOption={(inputValue, item) =>
          item.title.indexOf(inputValue) !== -1
        }
      />
    </div>
  )
}

export default CurationFormPackage
