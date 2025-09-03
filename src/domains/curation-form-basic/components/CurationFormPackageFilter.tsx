import { Package } from '@/types/package'
import { Select, Space, Input, Button } from 'antd'
import { useMemo } from 'react'
const { Search } = Input

interface Props {
  packages: Package[]
  searchText: string
  setSearchText: (text: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedRegion: string
  setSelectedRegion: (region: string) => void
  selectedState: string
  setSelectedState: (state: string) => void
  handleDeselectAll: () => void
}

const CurationFormPackageFilter = ({
  packages,
  searchText,
  setSearchText,
  selectedCategory,
  setSelectedCategory,
  selectedRegion,
  setSelectedRegion,
  selectedState,
  setSelectedState,
  handleDeselectAll,
}: Props) => {
  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>()
    packages.forEach((pkg: Package) => {
      pkg.categorys.forEach((cat) => uniqueCategories.add(cat))
    })
    return Array.from(uniqueCategories)
  }, [packages])

  const regions = useMemo(() => {
    const uniqueRegions = new Set<string>()
    packages.forEach((pkg: Package) => {
      pkg.regions.forEach((region) => uniqueRegions.add(region))
    })
    return Array.from(uniqueRegions)
  }, [packages])

  const states = useMemo(() => {
    const uniqueStates = new Set<string>()
    packages.forEach((pkg: Package) => {
      uniqueStates.add(pkg.state)
    })
    return Array.from(uniqueStates)
  }, [packages])

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Search
        placeholder="제목 또는 설명으로 검색"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ width: 300 }}
        allowClear
      />

      <Select
        placeholder="카테고리 필터"
        value={selectedCategory}
        onChange={setSelectedCategory}
        style={{ width: 150 }}
        allowClear
      >
        {categories.map((cat) => (
          <Select.Option key={cat} value={cat}>
            {cat}
          </Select.Option>
        ))}
      </Select>

      <Select
        placeholder="지역 필터"
        value={selectedRegion}
        onChange={setSelectedRegion}
        style={{ width: 150 }}
        allowClear
      >
        {regions.map((region) => (
          <Select.Option key={region} value={region}>
            {region}
          </Select.Option>
        ))}
      </Select>

      <Select
        placeholder="상태 필터"
        value={selectedState}
        onChange={setSelectedState}
        style={{ width: 120 }}
        allowClear
      >
        {states.map((state) => (
          <Select.Option key={state} value={state}>
            {state}
          </Select.Option>
        ))}
      </Select>

      <Button onClick={handleDeselectAll}>전체 해제</Button>
    </Space>
  )
}

export default CurationFormPackageFilter
