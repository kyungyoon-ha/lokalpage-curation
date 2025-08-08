import { Card } from 'antd'
import { CalendarOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons'

interface Props {
  curation: Curation
}

const CurationDetailGuest = ({ curation }: Props) => {
  return (
    <Card
      style={{
        maxWidth: 600,
        margin: '0 auto 32px auto',
        borderRadius: 12,
        background: '#fff',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <UserOutlined style={{ fontSize: 32, color: '#1976d2' }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 18 }}>
            {curation.customerName} 고객님을 위한 추천
          </div>
          <div style={{ color: '#888', fontSize: 15, marginTop: 2 }}>
            <CalendarOutlined style={{ marginRight: 4 }} /> 출발일:{' '}
            {curation.startDate} &nbsp;{' '}
            <TeamOutlined style={{ marginRight: 4 }} />{' '}
            {curation.amountAdult + curation.amountKid}명
          </div>
        </div>
        <div>
          <span
            style={{
              background: '#e3f2fd',
              color: '#1976d2',
              fontWeight: 600,
              borderRadius: 8,
              padding: '4px 12px',
              fontSize: 15,
            }}
          >
            추천 큐레이션
          </span>
        </div>
      </div>
    </Card>
  )
}

export default CurationDetailGuest
