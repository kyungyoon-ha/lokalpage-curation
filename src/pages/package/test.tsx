import React from 'react'
import { useRouter } from 'next/router'
import {
  Card,
  Typography,
  Row,
  Col,
  Tag,
  Button,
  Descriptions,
  List,
  Alert,
  Space,
} from 'antd'
import Image from 'next/image'
// import { ArrowLeftOutlined } from "@ant-design/icons";

const initialPackages: Package[] = [
  {
    id: 1,
    name: '세부 올인원 패키지',
    category: '올인원',
    duration: '3박 4일',
    price: 850000,
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
    desc: '세부의 모든 명소를 한 번에! 고래상어 스노클링부터 캐녀닝까지 체험할 수 있는 완벽한 패키지입니다.',
    mdReason:
      '처음 세부를 방문하시는 분들에게 추천합니다. 다양한 액티비티를 체험하면서 세부의 매력을 한 번에 느낄 수 있어요.',
    estimate: '결제는 예약 시 30% 선결제, 출발 7일 전까지 잔금 결제입니다.',
    payType: '카드/계좌이체',
    coupon: '2인 이상 예약 시 10% 할인, 조기예약 15% 할인',
    appeal: '전용 가이드와 함께하는 프리미엄 투어! 사진 촬영 서비스 무료 제공',
    includes: {
      1: ['공항 픽업', '호텔 체크인', '저녁식사'],
      2: ['고래상어 스노클링', '투말록 폭포', '점심식사'],
      3: ['캐녀닝', '모알보알 호핑', '점심식사'],
      4: ['자유시간', '공항 드랍'],
    },
    excludes: {
      1: ['개인 경비', '음료'],
      2: ['개인 경비', '음료'],
      3: ['개인 경비', '음료'],
      4: ['개인 경비', '음료'],
    },
    schedule: [
      { id: 1, type: '픽업', name: '공항 픽업', day: 1, start: 14, end: 15 },
      {
        id: 2,
        type: '투어',
        name: '고래상어 스노클링',
        day: 2,
        start: 6,
        end: 9,
      },
      { id: 3, type: '투어', name: '투말록 폭포', day: 2, start: 9, end: 11 },
      { id: 4, type: '투어', name: '캐녀닝', day: 3, start: 9, end: 14 },
      {
        id: 5,
        type: '투어',
        name: '모알보알 호핑',
        day: 3,
        start: 14,
        end: 17,
      },
      { id: 6, type: '드랍', name: '공항 드랍', day: 4, start: 16, end: 17 },
    ],
  },
  {
    id: 2,
    name: '보홀 원데이 투어',
    category: '원데이',
    duration: '1일',
    price: 180000,
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop',
    desc: '보홀의 대표 관광지를 하루 만에 둘러보는 효율적인 투어입니다.',
    mdReason:
      '시간이 부족하신 분들에게 추천합니다. 보홀의 핵심 명소들을 빠짐없이 둘러볼 수 있어요.',
    estimate: '당일 결제 가능하며, 현금 또는 카드로 결제하실 수 있습니다.',
    payType: '현금/카드',
    coupon: '4인 이상 예약 시 15% 할인',
    appeal: '전용 차량과 가이드가 함께하는 편안한 투어!',
    includes: {
      1: [
        '호텔 픽업',
        '초콜렛힐',
        '타르시어 원숭이',
        '점심식사',
        '로복강 크루즈',
        '숙소 드랍',
      ],
    },
    excludes: {
      1: ['개인 경비', '음료', '선택 액티비티'],
    },
    schedule: [
      { id: 1, type: '픽업', name: '호텔 픽업', day: 1, start: 8, end: 9 },
      { id: 2, type: '투어', name: '초콜렛힐', day: 1, start: 9, end: 10 },
      {
        id: 3,
        type: '투어',
        name: '타르시어 원숭이',
        day: 1,
        start: 10,
        end: 11,
      },
      { id: 4, type: '식사', name: '점심식사', day: 1, start: 11, end: 12 },
      {
        id: 5,
        type: '투어',
        name: '로복강 크루즈',
        day: 1,
        start: 12,
        end: 14,
      },
      { id: 6, type: '드랍', name: '숙소 드랍', day: 1, start: 16, end: 17 },
    ],
  },
  {
    id: 3,
    name: '골드호핑 + 마사지',
    category: '호핑',
    duration: '1일',
    price: 120000,
    img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop',
    desc: '세부의 아름다운 섬들을 둘러보고 마사지까지 즐기는 힐링 패키지입니다.',
    mdReason:
      '바다를 좋아하시는 분들에게 추천합니다. 아름다운 해변과 마사지로 완벽한 힐링을 경험하세요.',
    estimate: '예약 시 50% 선결제, 당일 잔금 결제입니다.',
    payType: '카드/현금',
    coupon: '마사지 90분으로 업그레이드 시 20,000원 추가',
    appeal:
      '전용 보트와 함께하는 프리미엄 호핑! 마사지로 피로를 완전히 해소하세요.',
    includes: {
      1: ['호텔 픽업', '골드호핑', '점심식사', '마사지', '숙소 드랍'],
    },
    excludes: {
      1: ['개인 경비', '음료', '선택 액티비티'],
    },
    schedule: [
      { id: 1, type: '픽업', name: '호텔 픽업', day: 1, start: 9, end: 10 },
      { id: 2, type: '투어', name: '골드호핑', day: 1, start: 10, end: 15 },
      { id: 3, type: '식사', name: '점심식사', day: 1, start: 15, end: 16 },
      { id: 4, type: '마사지', name: '마사지', day: 1, start: 16, end: 18 },
      { id: 5, type: '드랍', name: '숙소 드랍', day: 1, start: 18, end: 19 },
    ],
  },
  {
    id: 4,
    name: '캐녀닝 어드벤처',
    category: '액티비티',
    duration: '1일',
    price: 95000,
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop',
    desc: '자연 속에서 즐기는 스릴만점 캐녀닝 체험입니다.',
    mdReason:
      '모험을 좋아하시는 분들에게 추천합니다. 자연의 아름다움과 스릴을 동시에 경험할 수 있어요.',
    estimate: '예약 시 30% 선결제, 당일 잔금 결제입니다.',
    payType: '카드/현금',
    coupon: '짚라인 체험 추가 시 15,000원',
    appeal: '전문 가이드와 함께하는 안전한 캐녀닝! 사진 촬영 서비스 포함',
    includes: {
      1: ['호텔 픽업', '캐녀닝', '점심식사', '숙소 드랍'],
    },
    excludes: {
      1: ['개인 경비', '음료', '선택 액티비티'],
    },
    schedule: [
      { id: 1, type: '픽업', name: '호텔 픽업', day: 1, start: 5, end: 6 },
      { id: 2, type: '투어', name: '캐녀닝', day: 1, start: 9, end: 14 },
      { id: 3, type: '식사', name: '점심식사', day: 1, start: 14, end: 15 },
      { id: 4, type: '드랍', name: '숙소 드랍', day: 1, start: 15, end: 16 },
    ],
  },
  {
    id: 5,
    name: '세부 시티투어',
    category: '시티투어',
    duration: '1일',
    price: 65000,
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
    desc: '세부의 역사와 문화를 둘러보는 도시 투어입니다.',
    mdReason:
      '역사와 문화에 관심이 있으신 분들에게 추천합니다. 세부의 과거와 현재를 한 번에 느낄 수 있어요.',
    estimate: '당일 결제 가능하며, 현금 또는 카드로 결제하실 수 있습니다.',
    payType: '현금/카드',
    coupon: '마사지 추가 시 30,000원',
    appeal:
      '전용 차량과 가이드가 함께하는 편안한 투어! 쇼핑 시간도 충분히 제공',
    includes: {
      1: [
        '호텔 픽업',
        '마젤란 십자가',
        '산토니뇨 성당',
        '점심식사',
        '아얄라몰 쇼핑',
        '마사지',
        '숙소 드랍',
      ],
    },
    excludes: {
      1: ['개인 경비', '음료', '쇼핑 비용'],
    },
    schedule: [
      { id: 1, type: '픽업', name: '호텔 픽업', day: 1, start: 11, end: 12 },
      {
        id: 2,
        type: '투어',
        name: '마젤란 십자가',
        day: 1,
        start: 12,
        end: 13,
      },
      {
        id: 3,
        type: '투어',
        name: '산토니뇨 성당',
        day: 1,
        start: 13,
        end: 14,
      },
      { id: 4, type: '식사', name: '점심식사', day: 1, start: 14, end: 15 },
      {
        id: 5,
        type: '쇼핑',
        name: '아얄라몰 쇼핑',
        day: 1,
        start: 15,
        end: 17,
      },
      { id: 6, type: '마사지', name: '마사지', day: 1, start: 17, end: 19 },
      { id: 7, type: '드랍', name: '숙소 드랍', day: 1, start: 19, end: 20 },
    ],
  },
]
// Package 타입을 직접 정의 (initialPackages와 동일하게)
type ScheduleBlock = {
  id: number
  type: string
  name: string
  day: number
  start: number
  end: number
  fixed?: boolean
  reasonText?: string
}
type Package = {
  id: number
  name: string
  category: string
  duration: string
  price: number
  img: string
  desc: string
  includes?: { [day: number]: string[] }
  excludes?: { [day: number]: string[] }
  mdReason?: string
  estimate?: string
  payType?: string
  coupon?: string
  appeal?: string
  reviews?: { user: string; content: string }[]
  schedule: ScheduleBlock[]
}

const { Title, Paragraph } = Typography

const days = [
  { day: 1, date: '2024-07-01' },
  { day: 2, date: '2024-07-02' },
  { day: 3, date: '2024-07-03' },
]
const dayNumbers = days.map((d) => d.day)

const renderScheduleGrid = (
  schedule: ScheduleBlock[],
  days: { day: number; date: string }[],
  dayNumbers: number[],
) => {
  // 0~24시, DAY별 열, 블록(placeholder)
  return (
    <div style={{ overflowX: 'auto', margin: '16px 0' }}>
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid #eee',
          fontWeight: 500,
        }}
      >
        <div style={{ width: 60, textAlign: 'center', background: '#fafafa' }}>
          시간
        </div>
        {days.map(({ day, date }) => (
          <div
            key={day}
            style={{ flex: 1, textAlign: 'center', background: '#fafafa' }}
          >
            DAY{day}
            <div style={{ fontSize: 11, color: '#888' }}>{date}</div>
          </div>
        ))}
      </div>
      {[...Array(25).keys()].map((hour) => (
        <div
          key={hour}
          style={{
            display: 'flex',
            borderBottom: '1px solid #f5f5f5',
            minHeight: 28,
          }}
        >
          <div
            style={{
              width: 60,
              textAlign: 'center',
              color: '#888',
              fontSize: 12,
            }}
          >
            {hour}:00
          </div>
          {dayNumbers.map((day) => {
            const blocks = schedule?.filter(
              (s) => s.day === day && s.start <= hour && s.end > hour,
            )
            return (
              <div
                key={day}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  background: blocks?.length ? '#e3f2fd' : undefined,
                  borderLeft: '1px solid #f0f0f0',
                  fontSize: 13,
                  position: 'relative',
                  minHeight: 24,
                }}
              >
                {blocks?.map(
                  (block, idx) =>
                    block.start === hour && (
                      <div
                        key={block.name + idx}
                        style={{
                          position: 'relative',
                          marginBottom: 2,
                          background:
                            block.type === '투어'
                              ? '#90caf9'
                              : block.type === '마사지'
                                ? '#ffe082'
                                : block.type === '픽드랍'
                                  ? '#b2dfdb'
                                  : '#f8bbd0',
                          color: '#222',
                          borderRadius: 4,
                          zIndex: 1,
                          fontWeight: 500,
                          padding: 2,
                          marginTop: idx > 0 ? 2 : 0,
                        }}
                      >
                        {block.name}{' '}
                        {block.type !== '이유' && (
                          <Tag color="blue" style={{ marginLeft: 4 }}>
                            {block.type}
                          </Tag>
                        )}
                        {block.fixed && (
                          <Tag color="red" style={{ marginLeft: 4 }}>
                            고정
                          </Tag>
                        )}
                        {block.type === '이유' && (
                          <span style={{ fontSize: 12, color: '#888' }}>
                            ({block.reasonText})
                          </span>
                        )}
                      </div>
                    ),
                )}
              </div>
            )
          })}
        </div>
      ))}
      {/* DAY별 포함/불포함 요약 */}
      <div
        style={{
          display: 'flex',
          borderTop: '2px solid #1976d2',
          background: '#f5faff',
          minHeight: 48,
        }}
      >
        <div
          style={{
            width: 60,
            textAlign: 'center',
            fontWeight: 500,
            color: '#1976d2',
            padding: 8,
          }}
        >
          포함/불포함
        </div>
        {dayNumbers.map((day) => (
          <div
            key={day}
            style={{
              flex: 1,
              padding: 8,
              borderLeft: '1px solid #e3eafc',
              fontSize: 13,
            }}
          >
            <b>포함:</b>{' '}
            {/* {pkg?.includes?.[day]?.map((v) => v.name).join(", ") || "없음"} */}
            <br />
            <b>불포함:</b>
            {/* {pkg?.excludes?.[day]?.join(", ") || "없음"} */}
          </div>
        ))}
      </div>
    </div>
  )
}

const PackageDetailPage: React.FC = () => {
  const router = useRouter()
  // 패키지 id에 맞는 데이터 추출
  const pkg = initialPackages.find((p) => p.id === 1) as Package | undefined
  // const pkg = {
  //   id: 1,
  //   name: '패키지 1',
  //   category: '카테고리 1',
  //   duration: '1일',
  //   price: 100000,
  // } as Package

  if (!pkg) {
    return (
      <>
        {<Alert message="패키지를 찾을 수 없습니다." type="error" showIcon />}
      </>
    )
  }

  return (
    <div style={{ maxWidth: 1100, margin: '40px auto', padding: 0 }}>
      <Button
        type="link"
        // icon={<ArrowLeftOutlined />}
        onClick={() => router.back()}
        style={{ marginBottom: 16 }}
      >
        뒤로가기
      </Button>
      <Card bordered style={{ borderRadius: 16, marginBottom: 32 }}>
        <Row gutter={32} align="middle">
          <Col xs={24} md={8}>
            <Image
              src={pkg.img}
              alt={pkg.name}
              width={500}
              height={300}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: 12,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}
            />
          </Col>
          <Col xs={24} md={16}>
            <Title level={2} style={{ marginBottom: 0 }}>
              {pkg.name}
            </Title>
            <Space style={{ marginBottom: 8 }}>
              <Tag color="blue">{pkg.category}</Tag>
              <Tag color="geekblue">{pkg.duration}</Tag>
              <Tag color="purple">₩{pkg.price.toLocaleString()}</Tag>
            </Space>
            <Paragraph type="secondary" style={{ margin: '8px 0 0 0' }}>
              {pkg.desc}
            </Paragraph>
          </Col>
        </Row>
      </Card>

      {/* 설명 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이 패키지에 대한 설명</Title>
        <Paragraph>{pkg.desc}</Paragraph>
      </Card>

      {/* 추천 포인트 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이런 분께 추천해요</Title>
        <Paragraph>{pkg.mdReason}</Paragraph>
      </Card>

      {/* 스케줄 섹션 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>일정표</Title>
        <Alert
          message="아래는 DAY별 시간표와 실제 투어/마사지/픽드랍 일정이 한눈에 보이도록 시각화한 예시입니다."
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
        {renderScheduleGrid(pkg.schedule, days, dayNumbers)}
      </Card>

      {/* 포함/불포함 사항 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>포함/불포함 안내</Title>
        <Row gutter={32}>
          {dayNumbers.map((day) => (
            <Col key={day} xs={24} md={8}>
              <b>DAY{day}</b>
              <List
                size="small"
                header={<span>포함</span>}
                dataSource={pkg?.includes?.[day] || []}
                renderItem={(item) => <List.Item>{item}</List.Item>}
                locale={{ emptyText: '없음' }}
                style={{ marginBottom: 8 }}
              />
              <List
                size="small"
                header={<span>불포함</span>}
                dataSource={pkg?.excludes?.[day] || []}
                renderItem={(item) => <List.Item>{item}</List.Item>}
                locale={{ emptyText: '없음' }}
              />
            </Col>
          ))}
        </Row>
      </Card>

      {/* 견적서 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>견적 및 결제 안내</Title>
        <Descriptions bordered column={2} size="middle">
          <Descriptions.Item label="결제 방식">{pkg.payType}</Descriptions.Item>
          <Descriptions.Item label="1인 금액">
            ₩{pkg.price.toLocaleString()}
          </Descriptions.Item>
        </Descriptions>
        <Paragraph style={{ marginTop: 8 }}>{pkg.estimate}</Paragraph>
      </Card>

      {/* 쿠폰/무료 서비스 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>할인 및 무료 서비스</Title>
        <Paragraph>{pkg.coupon}</Paragraph>
      </Card>

      {/* 어필 */}
      <Card bordered style={{ marginBottom: 24 }}>
        <Title level={4}>이 패키지만의 특별 혜택</Title>
        <Paragraph>{pkg.appeal}</Paragraph>
      </Card>

      {/* 후기 섹션 제거 */}
    </div>
  )
}

export default PackageDetailPage
