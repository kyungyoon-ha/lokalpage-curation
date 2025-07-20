import React from "react";
import { useRouter } from "next/router";
import { Card, Button, Tag } from "antd";
import Image from "next/image";
// import { initialPackages } from "../package";
// import {
//   UserOutlined,
//   CalendarOutlined,
//   TeamOutlined,
//   PhoneOutlined,
//   GlobalOutlined,
//   MessageOutlined,
// } from "@ant-design/icons";

// 샘플 데이터 (실제 서비스에서는 API로 대체)
export const sampleCurations = [
  {
    id: 1,
    customerName: "홍길동",
    startDate: "2024-07-01",
    peopleCount: 3,
    duration: "3박 5일",
    packages: [
      {
        id: 1,
        title: "지친 직장인들을 위한 피로회복 마사지",
        description:
          "피로를 풀어주는 전문 마사지와 힐링 일정. 여행의 시작과 끝을 편안하게!",
        mdReason:
          "현지에서 직접 검증한 마사지샵과 일정만 선별. 고객 만족도 98%!",
        payType: "현장지불",
        coupon: "10% 할인 쿠폰 적용됨, 픽드랍 무료 1회",
        appeal: "무료 마사지 1회 추가, 일반 예약보다 10% 저렴",
        days: [
          { day: 1, label: "DAY1" },
          { day: 2, label: "DAY2" },
          { day: 3, label: "DAY3" },
        ],
        schedule: [
          {
            id: 1,
            name: "공항 픽업",
            day: 1,
            start: 8,
            end: 9,
            type: "픽드랍",
          },
          {
            id: 2,
            name: "캐녀닝",
            day: 1,
            start: 10,
            end: 16,
            type: "투어",
            fixed: true,
          },
          {
            id: 3,
            name: "점심식사",
            day: 1,
            start: 12,
            end: 13,
            type: "이유",
            reasonText: "로컬 맛집에서 점심",
          },
          {
            id: 4,
            name: "전신 마사지",
            day: 1,
            start: 17,
            end: 18,
            type: "마사지",
          },
          {
            id: 5,
            name: "호이안 야경 투어",
            day: 2,
            start: 18,
            end: 22,
            type: "투어",
          },
          {
            id: 6,
            name: "발 마사지",
            day: 2,
            start: 22,
            end: 23,
            type: "마사지",
          },
          {
            id: 7,
            name: "공항 샌딩",
            day: 3,
            start: 12,
            end: 13,
            type: "픽드랍",
          },
        ],
      },
      {
        id: 2,
        title: "여자 둘이 많이하는 투어",
        description:
          "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        mdReason: "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        payType: "전액지불",
        coupon: "쿠폰 적용 가능",
        appeal: "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        days: [
          { day: 1, label: "DAY1" },
          { day: 2, label: "DAY2" },
          { day: 3, label: "DAY3" },
        ],
        schedule: [
          {
            id: 1,
            name: "공항 픽업",
            day: 1,
            start: 9,
            end: 10,
            type: "픽드랍",
          },
          { id: 2, name: "시티투어", day: 1, start: 11, end: 16, type: "투어" },
          {
            id: 3,
            name: "점심식사",
            day: 1,
            start: 13,
            end: 14,
            type: "이유",
            reasonText: "현지 맛집",
          },
          { id: 4, name: "마사지", day: 2, start: 18, end: 19, type: "마사지" },
          {
            id: 5,
            name: "인스타그램 투어",
            day: 3,
            start: 10,
            end: 15,
            type: "투어",
          },
        ],
      },
    ],
    createdAt: "2024-06-01T10:00:00Z",
  },
  {
    id: 2,
    customerName: "김영희",
    startDate: "2024-08-10",
    peopleCount: 2,
    duration: "4박 5일",
    packages: [
      {
        id: 3,
        title: "어르신 가족 단체 관광",
        description: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        mdReason: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        payType: "현장지불",
        coupon: "쿠폰 적용 가능",
        appeal: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
        days: [
          { day: 1, label: "DAY1" },
          { day: 2, label: "DAY2" },
          { day: 3, label: "DAY3" },
          { day: 4, label: "DAY4" },
        ],
        schedule: [
          {
            id: 1,
            name: "공항 픽업",
            day: 1,
            start: 8,
            end: 9,
            type: "픽드랍",
          },
          {
            id: 2,
            name: "호텔 체크인",
            day: 1,
            start: 10,
            end: 11,
            type: "숙소",
          },
          { id: 3, name: "관광 투어", day: 2, start: 9, end: 17, type: "투어" },
          {
            id: 4,
            name: "가족 식사",
            day: 2,
            start: 18,
            end: 19,
            type: "이유",
            reasonText: "가족 레스토랑",
          },
          {
            id: 5,
            name: "호텔 휴식",
            day: 3,
            start: 12,
            end: 15,
            type: "숙소",
          },
          {
            id: 6,
            name: "공항 샌딩",
            day: 4,
            start: 10,
            end: 11,
            type: "픽드랍",
          },
        ],
      },
    ],
    createdAt: "2024-06-10T15:30:00Z",
  },
];

const highlightMap: { [key: number]: string[] } = {
  1: ["마사지 4회", "공항 픽드랍", "호텔 2박"],
  2: ["호텔 3박", "모든 식사", "관광 투어"],
  3: ["프리미엄 투어", "맛집 탐방", "소셜 가이드"],
};
const ratingMap: { [key: number]: number } = {
  1: 4.8,
  2: 4.7,
  3: 4.9,
};

const CurationDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const curation = sampleCurations.find((c) => String(c.id) === String(id));
  // const packageDetails = (curation?.packages || []).map((pkg) =>
  //   initialPackages.find((p) => p.id === pkg.id)
  // );
  const packageDetails = [];
  if (!curation) return <div>존재하지 않는 큐레이션입니다.</div>;

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "32px 0 60px 0",
        background: "#f7fafd",
      }}
    >
      {/* 상단 타이틀/설명 */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: "#222",
            marginBottom: 8,
          }}
        >
          <span role="img" aria-label="sparkle">
            ✨
          </span>{" "}
          특별한 여행을 위한 맞춤 큐레이션
        </div>
        <div style={{ fontSize: 16, color: "#555", marginBottom: 0 }}>
          고객님께서 가장 궁금해하시고, 많이 선택하시는 인기 패키지들을 엄선하여
          안내해드립니다.
          <br />각 패키지는 저희의 여행 전문가가 직접 체험하고 추천하는 특별한
          여행입니다.
        </div>
      </div>

      {/* 고객 정보 카드 */}
      <Card
        style={{
          maxWidth: 600,
          margin: "0 auto 32px auto",
          borderRadius: 12,
          background: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* <UserOutlined style={{ fontSize: 32, color: "#1976d2" }} /> */}
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>
              demo 고객님을 위한 추천
            </div>
            <div style={{ color: "#888", fontSize: 15, marginTop: 2 }}>
              {/* <CalendarOutlined style={{ marginRight: 4 }} /> 출발일:{" "} */}
              {curation.startDate} &nbsp;{" "}
              {/* <TeamOutlined style={{ marginRight: 4 }} /> {curation.peopleCount} */}
              명
            </div>
          </div>
          <div>
            <span
              style={{
                background: "#e3f2fd",
                color: "#1976d2",
                fontWeight: 600,
                borderRadius: 8,
                padding: "4px 12px",
                fontSize: 15,
              }}
            >
              추천 큐레이션
            </span>
          </div>
        </div>
      </Card>

      {/* 패키지 리스트 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          marginBottom: 40,
        }}
      >
        {packageDetails.map((pkg, idx) =>
          pkg ? (
            <Card
              key={pkg.id}
              style={{ borderRadius: 16, background: "#fff", padding: 0 }}
              bodyStyle={{ padding: 0 }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "stretch",
                }}
              >
                {/* 이미지 */}
                <div
                  style={{
                    flex: "0 0 220px",
                    background: "#f0f4fa",
                    borderRadius: "16px 0 0 16px",
                    minHeight: 180,
                    minWidth: 180,
                    overflow: "hidden",
                  }}
                >
                  {pkg.img ? (
                    <Image
                      src={pkg.img}
                      alt={pkg.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        minHeight: 180,
                        minWidth: 180,
                        objectFit: "cover",
                        borderRadius: "16px 0 0 16px",
                        display: "block",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        minHeight: 180,
                        minWidth: 180,
                        background: "#e0e7ef",
                        borderRadius: "16px 0 0 16px",
                      }}
                    />
                  )}
                </div>
                {/* 정보 */}
                <div
                  style={{
                    flex: 1,
                    padding: "24px 32px 24px 32px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <Tag color="blue" style={{ fontWeight: 600 }}>
                        {pkg.category}
                      </Tag>
                      <span style={{ color: "#888", fontSize: 15 }}>
                        {pkg.duration}
                      </span>
                      <span
                        style={{
                          color: "#1976d2",
                          fontWeight: 700,
                          fontSize: 15,
                          marginLeft: 8,
                        }}
                      >
                        ★ {ratingMap[pkg.id] || 4.8}
                      </span>
                    </div>
                    <div
                      style={{ fontWeight: 700, fontSize: 20, marginBottom: 4 }}
                    >
                      {pkg.name}
                    </div>
                    <div
                      style={{
                        color: "#1976d2",
                        fontWeight: 600,
                        fontSize: 15,
                        marginBottom: 8,
                      }}
                    >
                      ₩{pkg.price.toLocaleString()}{" "}
                      <span
                        style={{ color: "#888", fontWeight: 400, fontSize: 14 }}
                      >
                        / 1인 기준
                      </span>
                    </div>
                    <div
                      style={{ color: "#444", fontSize: 15, marginBottom: 8 }}
                    >
                      {pkg.desc}
                    </div>
                    <div
                      style={{
                        color: "#222",
                        fontWeight: 600,
                        fontSize: 15,
                        marginBottom: 4,
                      }}
                    >
                      패키지 하이라이트
                    </div>
                    <ul
                      style={{
                        color: "#555",
                        fontSize: 15,
                        margin: 0,
                        paddingLeft: 20,
                        marginBottom: 8,
                      }}
                    >
                      {(highlightMap[pkg.id] || pkg.includes || []).map(
                        (h: string, i: number) => (
                          <li key={i}>{h}</li>
                        )
                      )}
                    </ul>
                    <div
                      style={{ color: "#888", fontSize: 14, marginBottom: 0 }}
                    >
                      MD 추천 #{idx + 1}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: 12,
                      marginTop: 12,
                    }}
                  >
                    <Button
                      type="primary"
                      onClick={() => router.push(`/package/${pkg.id}`)}
                      style={{ fontWeight: 600 }}
                    >
                      자세히 보기
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ) : null
        )}
      </div>

      {/* 문의 및 상담 */}
      <div style={{ display: "flex", gap: 24, marginBottom: 40 }}>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: "#fffbe7",
            border: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* <MessageOutlined style={{ fontSize: 28, color: "#fbc02d" }} /> */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                카카오톡 상담
              </div>
              <div style={{ color: "#888", fontSize: 15 }}>@lokalpage</div>
            </div>
          </div>
        </Card>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: "#e7fbe7",
            border: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* <PhoneOutlined style={{ fontSize: 28, color: "#43a047" }} /> */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                전화 상담
              </div>
              <div style={{ color: "#888", fontSize: 15 }}>02-1234-5678</div>
            </div>
          </div>
        </Card>
        <Card
          style={{
            flex: 1,
            borderRadius: 12,
            background: "#e7f0fb",
            border: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* <GlobalOutlined style={{ fontSize: 28, color: "#1976d2" }} /> */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                웹사이트
              </div>
              <div style={{ color: "#888", fontSize: 15 }}>lokalpage.com</div>
            </div>
          </div>
        </Card>
      </div>

      {/* 회사 정보/수치 */}
      <Card
        style={{
          borderRadius: 16,
          background: "#fff",
          marginBottom: 0,
          padding: 0,
          border: "none",
        }}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ padding: "32px 24px 16px 24px", textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 8 }}>
            Lokalpage
          </div>
          <div style={{ color: "#555", fontSize: 15, marginBottom: 20 }}>
            15년간 축적된 여행 노하우와 현지 네트워크를 바탕으로 고객 맞춤형
            프리미엄 여행 서비스를 제공합니다.
            <br />
            단순한 여행이 아닌, 평생 기억에 남을 특별한 경험을 선사해드립니다.
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 48,
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: "#1976d2" }}>
                15+
              </div>
              <div style={{ color: "#888", fontSize: 14 }}>년 경력</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: "#1976d2" }}>
                5,000+
              </div>
              <div style={{ color: "#888", fontSize: 14 }}>만족 고객</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: "#1976d2" }}>
                4.9/5
              </div>
              <div style={{ color: "#888", fontSize: 14 }}>고객 만족도</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: "#1976d2" }}>
                24/7
              </div>
              <div style={{ color: "#888", fontSize: 14 }}>고객 지원</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CurationDetailPage;
