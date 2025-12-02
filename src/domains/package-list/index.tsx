import { Button, Space, Table, Card } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import { makeColumn } from './utils/makeColumn'
import { css } from '@emotion/react'
import { Typography } from 'antd'
import { fetchSearchPackage } from '@/lib/package'

const { Title } = Typography

const PackageList = () => {
  const router = useRouter()

  const columns = makeColumn(router)
  const { data, isPending, isError } = useQuery({
    queryKey: ['search-package'],
    queryFn: () =>
      fetchSearchPackage({
        page: 1,
        size: 100,
        query: { title: '', categorys: [], duration: null, regions: [] },
      }),
  })

  const packages = data?.data
  if (isError) return <div>데이터를 불러올 수 없습니다.</div>

  return (
    <div css={WrapperCSS}>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          padding: 32,
        }}
      >
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            패키지 목록
          </Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => router.push('/workspace/package/form-basic')}
          >
            패키지 추가
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={packages}
          bordered
          pagination={{ pageSize: 50 }}
          loading={isPending}
          size="small"
          rowKey="id"
        />
      </Card>
    </div>
  )
}

export default PackageList

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
