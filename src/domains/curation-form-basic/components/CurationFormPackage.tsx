import { Card, Table, Typography } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { useState, useMemo } from 'react'
import { fetchListPackage } from '@/lib/package'
import { Package } from '@/types/package'
import CurationFormPackageFilter from '@/domains/curation-form-basic/components/CurationFormPackageFilter'
import CurationFormPackageColumn from '@/domains/curation-form-basic/components/CurationFormPackageColumn'

const { Title } = Typography

interface Props {
  packageIds: string[]
  setPackageIds: (keys: string[]) => void
}

const CurationFormPackage = ({ packageIds, setPackageIds }: Props) => {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedRegion, setSelectedRegion] = useState<string>('')
  const [selectedState, setSelectedState] = useState<string>('')

  const { data, isLoading, isError } = useQuery({
    queryKey: ['list-package'],
    queryFn: () => fetchListPackage({ packageIds: [] }),
  })

  const packages = useMemo(
    () => data?.data.filter((pkg: Package) => pkg.state === 'active') || [],
    [data?.data],
  )

  // 필터링된 패키지 목록
  const filteredPackages = useMemo(() => {
    return packages.filter((pkg: Package) => {
      const matchesSearch =
        !searchText ||
        pkg.title.toLowerCase().includes(searchText.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchText.toLowerCase())

      const matchesCategory =
        !selectedCategory ||
        pkg.categorys.some((cat) => cat === selectedCategory)

      const matchesRegion =
        !selectedRegion ||
        pkg.regions.some((region) => region === selectedRegion)

      const matchesState = !selectedState || pkg.state === selectedState

      return matchesSearch && matchesCategory && matchesRegion && matchesState
    })
  }, [packages, searchText, selectedCategory, selectedRegion, selectedState])

  const handleDeselectAll = () => {
    const filteredIds = filteredPackages.map((pkg: Package) => pkg.id)
    setPackageIds(packageIds.filter((id) => !filteredIds.includes(id)))
  }

  if (isLoading) return <div>로딩 중...</div>
  if (isError) return <div>데이터를 불러올 수 없습니다.</div>

  return (
    <Card>
      <Title level={4} style={{ marginBottom: 16 }}>
        패키지 선택 ({packageIds.length}개 선택됨)
      </Title>
      <CurationFormPackageFilter
        packages={packages}
        searchText={searchText}
        setSearchText={setSearchText}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        selectedState={selectedState}
        setSelectedState={setSelectedState}
        handleDeselectAll={handleDeselectAll}
      />

      <Table
        columns={CurationFormPackageColumn({ packageIds, setPackageIds })}
        dataSource={filteredPackages}
        rowKey="id"
        pagination={false}
        scroll={{ x: 'max-content' }}
        size="small"
      />
    </Card>
  )
}

export default CurationFormPackage
