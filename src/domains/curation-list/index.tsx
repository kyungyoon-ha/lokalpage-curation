import { useRouter } from 'next/router'
import { Card, Space, Table, Typography, Button } from 'antd'
import { makeColumn } from './utils/makeColumn'
import { useQuery } from '@tanstack/react-query'
import { css } from '@emotion/react'

const { Title } = Typography

const CurationList = () => {
  const router = useRouter()
  const columns = makeColumn(router)

  const { data: curations, isLoading } = useQuery({
    queryKey: ['curations'],
    queryFn: async (): Promise<Curation[]> => {
      const response = await fetch('http://localhost:3000/api/curations')
      const data = await response.json()
      return data.data
    },
  })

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
            큐레이션
          </Title>
          <Button type="primary" onClick={() => router.push('/curation/form')}>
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
