import { PropsWithChildren } from 'react'
import { Card, Flex } from 'antd'
import {
  MessageOutlined,
  PhoneOutlined,
  GlobalOutlined,
} from '@ant-design/icons'

const CurationDetailLayout = ({ children }: PropsWithChildren) => {
  return (
    <Flex
      vertical
      gap={24}
      style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: '32px 0 60px 0',
        background: '#f7fafd',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: '#222',
            marginBottom: 8,
          }}
        >
          <span role="img" aria-label="sparkle">
            ✨
          </span>{' '}
          특별한 여행을 위한 맞춤 큐레이션
        </div>
        <div style={{ fontSize: 16, color: '#555', marginBottom: 0 }}>
          고객님께서 가장 궁금해하시고, 많이 선택하시는 인기 패키지들을 엄선하여
          안내해드립니다.
          <br />각 패키지는 저희의 여행 전문가가 직접 체험하고 추천하는 특별한
          여행입니다.
        </div>
      </div>
      {children}
      {/* 문의 및 상담 */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 40 }}>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: '#fffbe7',
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MessageOutlined style={{ fontSize: 28, color: '#fbc02d' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                카카오톡 채널
              </div>
              <div style={{ color: '#888', fontSize: 15 }}>@로컬페이지</div>
            </div>
          </div>
        </Card>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: '#e7fbe7',
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PhoneOutlined style={{ fontSize: 28, color: '#43a047' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                전화 상담
              </div>
              <div style={{ color: '#888', fontSize: 15 }}>02-1234-5678</div>
            </div>
          </div>
        </Card>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: '#e7f0fb',
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <GlobalOutlined style={{ fontSize: 28, color: '#1976d2' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                웹사이트
              </div>
              <div style={{ color: '#888', fontSize: 15 }}>
                lokalpagetour.com
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 회사 정보/수치 */}
      <Card
        style={{
          borderRadius: 16,
          background: '#fff',
          marginBottom: 0,
          padding: 0,
          border: 'none',
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ padding: '32px 24px 16px 24px', textAlign: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 8 }}>
            Lokalpage
          </div>
          <div style={{ color: '#555', fontSize: 15, marginBottom: 20 }}>
            15년간 축적된 여행 노하우와 현지 네트워크를 바탕으로 고객 맞춤형
            프리미엄 여행 서비스를 제공합니다.
            <br />
            단순한 여행이 아닌, 평생 기억에 남을 특별한 경험을 선사해드립니다.
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 48,
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#1976d2' }}>
                15+
              </div>
              <div style={{ color: '#888', fontSize: 14 }}>년 경력</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#1976d2' }}>
                5,000+
              </div>
              <div style={{ color: '#888', fontSize: 14 }}>만족 고객</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#1976d2' }}>
                4.9/5
              </div>
              <div style={{ color: '#888', fontSize: 14 }}>고객 만족도</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#1976d2' }}>
                24/7
              </div>
              <div style={{ color: '#888', fontSize: 14 }}>고객 지원</div>
            </div>
          </div>
        </div>
      </Card>
    </Flex>
  )
}

export default CurationDetailLayout
