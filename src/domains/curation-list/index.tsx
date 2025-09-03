import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from './utils/makeColumn'
import { useQuery } from '@tanstack/react-query'
import { css } from '@emotion/react'
import { fetchSearchCuration } from '@/lib/curation'
import LoadingFullPage from '@/components/LoadingFullPage'

const { Title } = Typography

const CurationList = () => {
  const router = useRouter()
  const columns = makeColumn(router)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['search-curation'],
    queryFn: () =>
      fetchSearchCuration({
        page: 1,
        size: 100,
        query: {},
      }),
  })

  const curations = data?.data || []
  if (isLoading) return <LoadingFullPage />
  if (isError) return <div>Error</div>

  return (
    <div css={WrapperCSS}>
      <Card
        bordered
        style={{
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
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
            큐레이션 목록
          </Title>
          <Button
            type="primary"
            onClick={() => router.push('/workspace/curation/form-basic')}
          >
            큐레이션 만들기
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={curations}
          rowKey="id"
          pagination={false}
          bordered
          loading={isLoading}
          size="small"
        />
      </Card>
    </div>
  )
}

export default CurationList

const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`
