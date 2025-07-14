import React, { useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/router";
import { Modal as AntdModal } from "antd";
import { Select as AntdSelect, Input as AntdInput, message } from "antd";
import Link from "next/link";

const { Option } = Select;

type ScheduleBlock = {
  id: number;
  type: string;
  name: string;
  day: number;
  start: number;
  end: number;
};

type Package = {
  id: number;
  name: string;
  category: string;
  duration: string;
  price: number;
  img: string;
  desc: string;
  includes: string[];
  schedule: ScheduleBlock[];
  mdReason?: string;
  estimate?: string;
  coupon?: string;
  appeal?: string;
};

export const initialPackages: Package[] = [
  {
    id: 1,
    name: "지친 직장인들을 위한 피로회복 마사지",
    category: "마사지",
    duration: "3박 5일",
    price: 350000,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    desc: "피로를 회복하고 스트레스를 해소하는 마사지 패키지입니다.",
    includes: ["마사지 4회", "공항 픽드랍", "호텔 2박"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      {
        id: 2,
        type: "마사지",
        name: "전신 마사지",
        day: 1,
        start: 10,
        end: 12,
      },
      { id: 3, type: "숙소", name: "호텔 체크인", day: 1, start: 13, end: 14 },
    ],
    mdReason: "피로를 회복하고 스트레스를 해소하는 마사지 패키지입니다.",
    estimate: "₩350,000",
    coupon: "쿠폰 적용 가능",
    appeal: "피로를 회복하고 스트레스를 해소하는 마사지 패키지입니다.",
  },
  {
    id: 2,
    name: "어르신 가족 단체 관광",
    category: "가족",
    duration: "4박 6일",
    price: 320000,
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    desc: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
    includes: ["호텔 3박", "모든 식사", "관광 투어"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "숙소", name: "호텔 체크인", day: 1, start: 10, end: 11 },
      {
        id: 3,
        type: "투어",
        name: "첫날 저녁 식사",
        day: 1,
        start: 18,
        end: 19,
      },
    ],
    mdReason: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
    estimate: "₩320,000",
    coupon: "쿠폰 적용 가능",
    appeal: "가족과 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
  },
  {
    id: 3,
    name: "여자 둘이 많이하는 투어",
    category: "투어",
    duration: "2박 3일",
    price: 280000,
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    desc: "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
    includes: ["호텔 2박", "모든 식사", "투어 프로그램"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "투어", name: "시티투어", day: 1, start: 10, end: 15 },
      { id: 3, type: "숙소", name: "호텔 체크인", day: 1, start: 16, end: 17 },
    ],
    mdReason: "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
    estimate: "₩280,000",
    coupon: "쿠폰 적용 가능",
    appeal: "여자 둘이 함께 여행하며 즐거운 시간을 보내는 패키지입니다.",
  },
  // 추가 패키지들
  {
    id: 4,
    name: "인스타그램 투어",
    category: "투어",
    duration: "2박 3일",
    price: 310000,
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    desc: "인생샷 명소만 골라가는 인스타그램 핫플 투어!",
    includes: ["포토스팟 투어", "호텔 2박", "가이드", "조식"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 1, end: 2 },
      { id: 2, type: "투어", name: "오슬롭 투어", day: 1, start: 3, end: 11 },
      { id: 3, type: "투어", name: "카페 투어", day: 1, start: 14, end: 16 },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 17, end: 18 },
    ],
    mdReason: "SNS에서 인기 많은 명소만 엄선!",
    estimate: "₩310,000",
    coupon: "SNS 인증시 5% 할인",
    appeal: "인생샷 보장, 카페 무료 음료 제공",
  },
  {
    id: 5,
    name: "먹짱을 위한 먹방투어(코코레스토랑 무료)",
    category: "미식",
    duration: "3박 4일",
    price: 390000,
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    desc: "세부 현지 맛집과 코코레스토랑 무료 식사 포함!",
    includes: ["코코레스토랑 식사", "현지 맛집 투어", "호텔 3박"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "투어", name: "맛집 투어", day: 1, start: 11, end: 14 },
      { id: 3, type: "투어", name: "코코레스토랑", day: 1, start: 18, end: 20 },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 21, end: 22 },
    ],
    mdReason: "먹짱 MD가 직접 선정한 맛집만!",
    estimate: "₩390,000",
    coupon: "코코레스토랑 1회 무료",
    appeal: "식도락 여행자 강추!",
  },
  {
    id: 6,
    name: "1일 1마사지(1회 무료)",
    category: "마사지",
    duration: "3박 5일",
    price: 370000,
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    desc: "매일 전문 마사지, 1회 무료 혜택까지!",
    includes: ["마사지 4회", "호텔 3박", "조식"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "마사지", name: "마사지", day: 1, start: 10, end: 11 },
      { id: 3, type: "투어", name: "관광", day: 1, start: 13, end: 17 },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 18, end: 19 },
    ],
    mdReason: "매일 피로회복, 1회 무료 제공!",
    estimate: "₩370,000",
    coupon: "마사지 1회 무료",
    appeal: "피로회복에 최적화된 일정",
  },
  {
    id: 7,
    name: "단체 워크샵 패키지",
    category: "단체",
    duration: "2박 3일",
    price: 450000,
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    desc: "워크샵/세미나/단체 여행에 최적화된 패키지!",
    includes: ["세미나룸", "단체 식사", "호텔 2박"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "세미나", name: "세미나", day: 1, start: 10, end: 12 },
      {
        id: 3,
        type: "투어",
        name: "단체 레크리에이션",
        day: 1,
        start: 14,
        end: 17,
      },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 18, end: 19 },
    ],
    mdReason: "단체 맞춤 일정, 회의+여행 모두 만족!",
    estimate: "₩450,000",
    coupon: "20인 이상 10% 할인",
    appeal: "워크샵/MT/단체여행 강추",
  },
  {
    id: 8,
    name: "친구와 24시간 패키지(10% 할인)",
    category: "우정",
    duration: "1박 2일",
    price: 210000,
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    desc: "친구와 24시간 꽉 채우는 액티비티+파티!",
    includes: ["액티비티", "파티", "호텔 1박"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      { id: 2, type: "투어", name: "액티비티", day: 1, start: 10, end: 15 },
      { id: 3, type: "파티", name: "파티", day: 1, start: 18, end: 22 },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 23, end: 24 },
    ],
    mdReason: "친구와 추억 만들기 최적!",
    estimate: "₩210,000",
    coupon: "2인 예약시 10% 할인",
    appeal: "24시간 내내 즐기는 일정",
  },
  {
    id: 9,
    name: "사랑받는 스케줄러 패키지",
    category: "커플",
    duration: "2박 3일",
    price: 330000,
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    desc: "연인/가족 모두 만족하는 완벽 스케줄!",
    includes: ["커플 액티비티", "호텔 2박", "로맨틱 디너"],
    schedule: [
      { id: 1, type: "픽드랍", name: "공항 픽업", day: 1, start: 8, end: 9 },
      {
        id: 2,
        type: "투어",
        name: "커플 액티비티",
        day: 1,
        start: 10,
        end: 13,
      },
      { id: 3, type: "이유", name: "로맨틱 디너", day: 1, start: 18, end: 20 },
      { id: 4, type: "숙소", name: "호텔 체크인", day: 1, start: 21, end: 22 },
    ],
    mdReason: "누구나 만족하는 일정, 고민 끝!",
    estimate: "₩330,000",
    coupon: "커플 예약시 와인 증정",
    appeal: "스케줄 걱정 없는 완벽 플랜",
  },
];

const PackagePage: React.FC = () => {
  const [packages, setPackages] = useState<Package[]>(initialPackages);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<Package | null>(null);
  const [preview, setPreview] = useState<
    Partial<Package & { excludes?: string | string[]; payType?: string }>
  >({});
  const router = useRouter();
  const [scheduleEditorOpen, setScheduleEditorOpen] = useState(false);
  const [scheduleDraft, setScheduleDraft] = useState<ScheduleBlock[]>([]);
  const [daysDraft, setDaysDraft] = useState([
    { day: 1, label: "DAY1" },
    { day: 2, label: "DAY2" },
    { day: 3, label: "DAY3" },
  ]);
  const [editingBlock, setEditingBlock] = useState<ScheduleBlock | null>(null);
  const [blockEditModalOpen, setBlockEditModalOpen] = useState(false);

  // SSR/CSR hydration 에러 방지를 위한 id 생성 함수
  const getNextId = (pkgs: Package[]) =>
    pkgs.length > 0 ? Math.max(...pkgs.map((p) => p.id)) + 1 : 1;

  const handleOk = () => {
    form.validateFields().then(
      (
        values: Omit<Package, "id" | "includes" | "excludes" | "schedule"> & {
          includes: string;
          excludes: string;
          schedule: ScheduleBlock[] | string;
        }
      ) => {
        // 포함/불포함은 쉼표로 분리된 배열로 변환
        const includes = values.includes
          ? values.includes
              .split(",")
              .map((v: string) => v.trim())
              .filter(Boolean)
          : [];
        const excludes = values.excludes
          ? values.excludes
              .split(",")
              .map((v: string) => v.trim())
              .filter(Boolean)
          : [];
        // schedule은 ScheduleBlock[]로 받음 (string[] 입력은 지원하지 않음)
        const schedule =
          Array.isArray(values.schedule) &&
          typeof values.schedule[0] === "object"
            ? (values.schedule as ScheduleBlock[])
            : [];
        const newValues = { ...values, includes, excludes, schedule };
        if (editing) {
          setPackages((pkgs) =>
            pkgs.map((pkg) =>
              pkg.id === editing.id ? { ...editing, ...newValues } : pkg
            )
          );
        } else {
          setPackages((pkgs) => [
            ...pkgs,
            { ...newValues, id: getNextId(pkgs) },
          ]);
        }
        setEditing(null);
      }
    );
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "정말 삭제하시겠습니까?",
      onOk: () => setPackages((pkgs) => pkgs.filter((pkg) => pkg.id !== id)),
      okText: "삭제",
      cancelText: "취소",
    });
  };

  const handleClone = (record: Package) => {
    setPackages((pkgs) => {
      const newPkg = {
        ...record,
        id: getNextId(pkgs),
        name: `복제 - ${record.name}`,
        schedule: record.schedule.map((block, idx) => ({
          ...block,
          id: idx + 1,
        })),
      };
      return [newPkg, ...pkgs];
    });
  };

  const columns = [
    {
      title: "패키지명",
      dataIndex: "name",
      key: "name",
      render: (text: string, record: Package) => (
        <Space direction="vertical" size={0}>
          <b>{text}</b>
          <div style={{ fontSize: 12, color: "#888" }}>
            {record.category} | {record.duration}
          </div>
        </Space>
      ),
    },
    {
      title: "훅/설명",
      key: "desc",
      render: (_: unknown, record: Package) => (
        <div style={{ maxWidth: 180, whiteSpace: "pre-line", fontSize: 13 }}>
          {record.desc?.slice(0, 40) || ""}
        </div>
      ),
    },
    {
      title: "MD 추천",
      key: "mdReason",
      render: (_: unknown, record: Package) => (
        <div style={{ maxWidth: 180, whiteSpace: "pre-line", fontSize: 13 }}>
          {record.mdReason?.slice(0, 40) || "-"}
        </div>
      ),
    },
    {
      title: "견적",
      key: "estimate",
      render: (_: unknown, record: Package) => (
        <div style={{ fontSize: 13 }}>
          {record.estimate || `₩${record.price?.toLocaleString()}`}
        </div>
      ),
    },
    {
      title: "쿠폰/어필",
      key: "coupon",
      render: (_: unknown, record: Package) => (
        <div style={{ maxWidth: 120, fontSize: 13 }}>
          {record.coupon ? <div>{record.coupon.slice(0, 20)}</div> : "-"}
          {record.appeal ? (
            <div style={{ color: "#1976d2" }}>{record.appeal.slice(0, 20)}</div>
          ) : null}
        </div>
      ),
    },
    {
      title: "액션",
      key: "action",
      render: (_: unknown, record: Package) => (
        <Space>
          <Link href={`/package/${record.id}`} passHref>
            <Button icon={<EyeOutlined />} size="small">
              상세
            </Button>
          </Link>
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => router.push(`/package/form?id=${record.id}`)}
          >
            수정
          </Button>
          <Button
            icon={<DeleteOutlined />}
            size="small"
            danger
            onClick={() => handleDelete(record.id)}
          >
            삭제
          </Button>
          <Button size="small" onClick={() => handleClone(record)}>
            복제
          </Button>
        </Space>
      ),
    },
  ];

  const handleFormChange = (_: unknown, allValues: Partial<Package>) => {
    setPreview(allValues);
  };

  // 일정 편집 모달 열기
  const handleScheduleEdit = () => {
    // 현재 입력값에서 schedule 파싱
    const values = form.getFieldsValue();
    let scheduleArr: ScheduleBlock[] = [];
    if (Array.isArray(values.schedule)) {
      scheduleArr = values.schedule as ScheduleBlock[];
    }
    setScheduleDraft(scheduleArr);
    setScheduleEditorOpen(true);
  };

  // 일정 편집 모달에서 저장
  const saveScheduleEditor = () => {
    // scheduleDraft를 쉼표로 join해서 form에 반영
    form.setFieldValue("schedule", scheduleDraft.map((b) => b.name).join(", "));
    setScheduleEditorOpen(false);
    // 미리보기도 갱신
    setPreview({
      ...form.getFieldsValue(),
      schedule: scheduleDraft.map((b) => b.name).join(", "),
    });
  };

  // 블록 추가/수정 폼
  const openBlockEdit = (day: number, hour: number, block?: ScheduleBlock) => {
    if (block) {
      setEditingBlock(block);
    } else {
      setEditingBlock({
        id: Date.now(),
        name: "",
        day,
        start: hour,
        end: hour + 1,
        type: "투어",
      });
    }
    setBlockEditModalOpen(true);
  };
  const saveBlockEdit = () => {
    if (!editingBlock) return;
    if (!editingBlock.name) {
      message.error("일정명을 입력하세요.");
      return;
    }
    if (editingBlock.end <= editingBlock.start) {
      message.error("종료시간은 시작시간보다 커야 합니다.");
      return;
    }
    // 겹침 체크
    const overlap = scheduleDraft.some(
      (b) =>
        b.id !== editingBlock.id &&
        b.day === editingBlock.day &&
        !(b.end <= editingBlock.start || b.start >= editingBlock.end)
    );
    if (overlap) {
      message.error("해당 시간에 이미 다른 일정이 있습니다.");
      return;
    }
    setScheduleDraft((draft) => {
      const exists = draft.find((b) => b.id === editingBlock.id);
      if (exists) {
        return draft.map((b) => (b.id === editingBlock.id ? editingBlock : b));
      } else {
        return [...draft, editingBlock];
      }
    });
    setBlockEditModalOpen(false);
  };
  const deleteBlockEdit = () => {
    if (!editingBlock) return;
    setScheduleDraft((draft) => draft.filter((b) => b.id !== editingBlock.id));
    setBlockEditModalOpen(false);
  };

  // 일정 블록 추가
  const addScheduleBlock = (day: number, hour: number) => {
    openBlockEdit(day, hour);
  };

  // 일정 블록 삭제
  const removeScheduleBlock = (id: number) => {
    const block = scheduleDraft.find((b) => b.id === id);
    if (block) openBlockEdit(block.day, block.start, block);
  };

  // DAY 추가
  const addDay = () => {
    const nextDay = daysDraft.length + 1;
    setDaysDraft([...daysDraft, { day: nextDay, label: `DAY${nextDay}` }]);
  };
  // DAY 삭제
  const removeDay = (day: number) => {
    if (daysDraft.length <= 1) return;
    setDaysDraft(daysDraft.filter((d) => d.day !== day));
    setScheduleDraft(scheduleDraft.filter((b) => b.day !== day));
  };
  // DAY 순서 변경
  const moveDay = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= daysDraft.length) return;
    const newDays = [...daysDraft];
    const [moved] = newDays.splice(fromIdx, 1);
    newDays.splice(toIdx, 0, moved);
    setDaysDraft(newDays);
    // 일정도 DAY 번호에 맞게 재정렬
    const dayMap = newDays.map((d, i) => ({ old: d.day, new: i + 1 }));
    setScheduleDraft(
      scheduleDraft.map((b) => {
        const found = dayMap.find((m) => m.old === b.day);
        return found ? { ...b, day: found.new } : b;
      })
    );
    setDaysDraft(
      newDays.map((d, i) => ({ ...d, day: i + 1, label: `DAY${i + 1}` }))
    );
  };

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "40px auto",
        padding: 0,
        gap: 32,
      }}
    >
      <div style={{ flex: 1 }}>
        <Space style={{ marginBottom: 24 }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => router.push("/package/form")}
          >
            패키지 추가
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={packages.map((pkg) => ({ ...pkg, key: pkg.id }))}
          bordered
          pagination={{ pageSize: 8 }}
        />
      </div>
      <Modal
        title={editing ? "패키지 수정" : "패키지 추가"}
        open={!!editing}
        onOk={handleOk}
        onCancel={() => {
          setEditing(null);
        }}
        okText={editing ? "수정" : "추가"}
        cancelText="취소"
        width={900}
      >
        <div style={{ display: "flex", gap: 32 }}>
          <div style={{ flex: 1 }}>
            <Form
              form={form}
              layout="vertical"
              onValuesChange={handleFormChange}
            >
              <Form.Item
                name="name"
                label="패키지명"
                rules={[{ required: true, message: "패키지명을 입력하세요." }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name="category"
                label="카테고리"
                rules={[{ required: true, message: "카테고리를 입력하세요." }]}
              >
                <Select>
                  <Option value="마사지">마사지</Option>
                  <Option value="가족">가족</Option>
                  <Option value="투어">투어</Option>
                  <Option value="SNS">SNS</Option>
                  <Option value="기타">기타</Option>
                </Select>
              </Form.Item>
              <Form.Item
                name="duration"
                label="기간"
                rules={[{ required: true, message: "기간을 입력하세요." }]}
              >
                <Input placeholder="예: 3박 5일" />
              </Form.Item>
              <Form.Item
                name="price"
                label="1인 금액"
                rules={[{ required: true, message: "금액을 입력하세요." }]}
              >
                <InputNumber min={0} style={{ width: "100%" }} />
              </Form.Item>
              <Form.Item
                name="img"
                label="이미지 URL"
                rules={[
                  { required: true, message: "이미지 URL을 입력하세요." },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>
              <Form.Item
                name="desc"
                label="설명"
                rules={[{ required: true, message: "설명을 입력하세요." }]}
              >
                <Input.TextArea rows={2} />
              </Form.Item>
              <Form.Item
                name="mdReason"
                label="추천 포인트 (설명/MD 추천 이유 통합)"
                rules={[
                  { required: true, message: "추천 포인트를 입력하세요." },
                ]}
              >
                <Input.TextArea rows={2} />
              </Form.Item>
              <Form.Item
                name="schedule"
                label="일정 (쉼표로 구분)"
                rules={[{ required: true, message: "일정을 입력하세요." }]}
              >
                <Input
                  placeholder="예: 공항 픽업, 호텔 체크인, 마사지 2시간"
                  style={{ width: "calc(100% - 110px)", marginRight: 8 }}
                />
                <Button
                  type="dashed"
                  onClick={handleScheduleEdit}
                  style={{ marginLeft: 8 }}
                >
                  일정 편집
                </Button>
              </Form.Item>
              <Form.Item
                name="includes"
                label="포함사항 (쉼표로 구분)"
                rules={[{ required: true, message: "포함사항을 입력하세요." }]}
              >
                <Input placeholder="예: 마사지 4회, 공항 픽드랍, 호텔 2박" />
              </Form.Item>
              <Form.Item name="excludes" label="불포함사항 (쉼표로 구분)">
                <Input placeholder="예: 저녁식사, 항공권" />
              </Form.Item>
              <Form.Item
                name="payType"
                label="결제방식"
                rules={[{ required: true, message: "결제방식을 입력하세요." }]}
              >
                <Select>
                  <Option value="현장지불">현장지불</Option>
                  <Option value="전액지불">전액지불</Option>
                </Select>
              </Form.Item>
              <Form.Item
                name="estimate"
                label="견적"
                rules={[{ required: true, message: "견적을 입력하세요." }]}
              >
                <Input placeholder="예: 1인 350,000원" />
              </Form.Item>
              <Form.Item name="coupon" label="쿠폰">
                <Input placeholder="예: 10% 할인 쿠폰 적용됨, 픽드랍 무료 1회" />
              </Form.Item>
              <Form.Item name="appeal" label="어필">
                <Input placeholder="예: 무료 마사지 1회 추가, 일반 예약보다 10% 저렴" />
              </Form.Item>
            </Form>
          </div>
          <div
            style={{
              flex: 1,
              minWidth: 320,
              background: "#fafbfc",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #eee",
              maxHeight: 600,
              overflowY: "auto",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 12 }}>
              미리보기
            </div>
            {preview.img && (
              <img
                src={preview.img}
                alt="preview"
                style={{
                  width: "100%",
                  borderRadius: 8,
                  marginBottom: 12,
                  objectFit: "cover",
                  maxHeight: 180,
                }}
              />
            )}
            <div style={{ fontWeight: 700, fontSize: 20 }}>
              {preview.name || "패키지명"}
            </div>
            <div style={{ color: "#1976d2", marginBottom: 8 }}>
              {preview.category} | {preview.duration}
            </div>
            <div style={{ color: "#888", marginBottom: 8 }}>{preview.desc}</div>
            <div style={{ marginBottom: 8 }}>
              <b>추천 포인트:</b> {preview.mdReason}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>일정:</b>{" "}
              {preview.schedule
                ? typeof preview.schedule === "string"
                  ? (preview.schedule as string)
                      .split(",")
                      .map((v: string, i: number, arr: string[]) => (
                        <span key={i}>
                          {v.trim()}
                          {i < arr.length - 1 ? ", " : ""}
                        </span>
                      ))
                  : Array.isArray(preview.schedule)
                    ? (preview.schedule as ScheduleBlock[]).map(
                        (v: ScheduleBlock, i: number, arr: ScheduleBlock[]) => (
                          <span key={i}>
                            {v.name}
                            {i < arr.length - 1 ? ", " : ""}
                          </span>
                        )
                      )
                    : "-"
                : "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>포함사항:</b>{" "}
              {preview.includes
                ? typeof preview.includes === "string"
                  ? (preview.includes as string)
                      .split(",")
                      .map((v: string, i: number, arr: string[]) => (
                        <span key={i}>
                          {v.trim()}
                          {i < arr.length - 1 ? ", " : ""}
                        </span>
                      ))
                  : Array.isArray(preview.includes)
                    ? (preview.includes as string[]).map(
                        (v: string, i: number, arr: string[]) => (
                          <span key={i}>
                            {v}
                            {i < arr.length - 1 ? ", " : ""}
                          </span>
                        )
                      )
                    : "-"
                : "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>불포함사항:</b>{" "}
              {preview.excludes
                ? typeof preview.excludes === "string"
                  ? (preview.excludes as string)
                      .split(",")
                      .map((v: string, i: number, arr: string[]) => (
                        <span key={i}>
                          {v.trim()}
                          {i < arr.length - 1 ? ", " : ""}
                        </span>
                      ))
                  : Array.isArray(preview.excludes)
                    ? (preview.excludes as string[]).map(
                        (v: string, i: number, arr: string[]) => (
                          <span key={i}>
                            {v}
                            {i < arr.length - 1 ? ", " : ""}
                          </span>
                        )
                      )
                    : "-"
                : "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>결제방식:</b> {preview.payType || "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>견적:</b> {preview.estimate || "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>쿠폰:</b> {preview.coupon || "-"}
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>어필:</b> {preview.appeal || "-"}
            </div>
          </div>
        </div>
      </Modal>
      {/* 일정 편집 모달 */}
      <AntdModal
        open={scheduleEditorOpen}
        onCancel={() => setScheduleEditorOpen(false)}
        onOk={saveScheduleEditor}
        title="일정 편집"
        width={700}
      >
        <div
          style={{
            marginBottom: 12,
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <Button size="small" onClick={addDay}>
            DAY 추가
          </Button>
          {daysDraft.map((d, idx) => (
            <span key={d.day} style={{ marginRight: 8 }}>
              <b>{d.label}</b>
              <Button
                size="small"
                style={{ marginLeft: 2 }}
                onClick={() => moveDay(idx, idx - 1)}
                disabled={idx === 0}
              >
                ↑
              </Button>
              <Button
                size="small"
                style={{ marginLeft: 2 }}
                onClick={() => moveDay(idx, idx + 1)}
                disabled={idx === daysDraft.length - 1}
              >
                ↓
              </Button>
              <Button
                size="small"
                danger
                style={{ marginLeft: 2 }}
                onClick={() => removeDay(d.day)}
                disabled={daysDraft.length === 1}
              >
                삭제
              </Button>
            </span>
          ))}
        </div>
        <div style={{ overflowX: "auto", marginBottom: 16 }}>
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid #eee",
              fontWeight: 500,
            }}
          >
            <div
              style={{ width: 60, textAlign: "center", background: "#fafafa" }}
            >
              시간
            </div>
            {daysDraft.map((d) => (
              <div
                key={d.day}
                style={{ flex: 1, textAlign: "center", background: "#fafafa" }}
              >
                {d.label}
              </div>
            ))}
          </div>
          {[...Array(24).keys()].map((hour) => (
            <div
              key={hour}
              style={{
                display: "flex",
                borderBottom: "1px solid #f5f5f5",
                minHeight: 28,
              }}
            >
              <div
                style={{
                  width: 60,
                  textAlign: "center",
                  color: "#888",
                  fontSize: 12,
                }}
              >
                {hour}:00
              </div>
              {daysDraft.map((d) => {
                const blocks = scheduleDraft.filter(
                  (b) => b.day === d.day && b.start <= hour && b.end > hour
                );
                return (
                  <div
                    key={d.day}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      borderLeft: "1px solid #f0f0f0",
                      fontSize: 13,
                      position: "relative",
                      minHeight: 24,
                      background: blocks.length ? "#e3f2fd" : undefined,
                    }}
                  >
                    {blocks.map(
                      (block, idx) =>
                        block.start === hour && (
                          <div
                            key={block.id}
                            style={{
                              position: "relative",
                              marginBottom: 2,
                              background: "#90caf9",
                              color: "#222",
                              borderRadius: 4,
                              zIndex: 1,
                              fontWeight: 500,
                              padding: 2,
                              marginTop: idx > 0 ? 2 : 0,
                              cursor: "pointer",
                            }}
                            onClick={() => removeScheduleBlock(block.id)}
                            title="클릭 시 삭제"
                          >
                            {block.name}{" "}
                            <span
                              style={{
                                fontSize: 11,
                                color: "#1976d2",
                                marginLeft: 4,
                              }}
                            >
                              {block.type}
                            </span>
                          </div>
                        )
                    )}
                    <Button
                      size="small"
                      type="text"
                      style={{ fontSize: 11, padding: 0, color: "#1976d2" }}
                      onClick={() => addScheduleBlock(d.day, hour)}
                    >
                      +
                    </Button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div style={{ color: "#888", fontSize: 13 }}>
          DAY 추가/삭제, 순서 변경, 셀 클릭 시 일정 추가, 블록 클릭 시 삭제
          (1차: 드래그/수정은 추후)
        </div>
      </AntdModal>
      {/* 일정 블록 추가/수정 모달 */}
      <AntdModal
        open={blockEditModalOpen}
        onCancel={() => setBlockEditModalOpen(false)}
        onOk={saveBlockEdit}
        title={
          editingBlock && scheduleDraft.find((b) => b.id === editingBlock.id)
            ? "일정 수정"
            : "일정 추가"
        }
        okText={
          editingBlock && scheduleDraft.find((b) => b.id === editingBlock.id)
            ? "수정"
            : "추가"
        }
        cancelText="취소"
        footer={[
          <Button
            key="delete"
            danger
            onClick={deleteBlockEdit}
            style={{ float: "left" }}
            hidden={
              !editingBlock ||
              !scheduleDraft.find((b) => b.id === editingBlock.id)
            }
          >
            삭제
          </Button>,
          <Button key="cancel" onClick={() => setBlockEditModalOpen(false)}>
            취소
          </Button>,
          <Button key="ok" type="primary" onClick={saveBlockEdit}>
            {editingBlock && scheduleDraft.find((b) => b.id === editingBlock.id)
              ? "수정"
              : "추가"}
          </Button>,
        ]}
      >
        {editingBlock && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <AntdInput
              value={editingBlock.name}
              onChange={(e) =>
                setEditingBlock({ ...editingBlock, name: e.target.value })
              }
              placeholder="일정명(예: 마사지, 투어 등)"
            />
            <AntdSelect
              value={editingBlock.type}
              onChange={(v) => setEditingBlock({ ...editingBlock, type: v })}
              style={{ width: 160 }}
              options={[
                { value: "투어", label: "투어" },
                { value: "마사지", label: "마사지" },
                { value: "픽드랍", label: "픽드랍" },
                { value: "이유", label: "이유(기타)" },
              ]}
            />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span>시작</span>
              <AntdSelect
                value={editingBlock.start}
                onChange={(v) => setEditingBlock({ ...editingBlock, start: v })}
                style={{ width: 80 }}
                options={Array.from({ length: 24 }, (_, i) => ({
                  value: i,
                  label: `${i}:00`,
                }))}
              />
              <span>~ 종료</span>
              <AntdSelect
                value={editingBlock.end}
                onChange={(v) => setEditingBlock({ ...editingBlock, end: v })}
                style={{ width: 80 }}
                options={Array.from({ length: 24 }, (_, i) => ({
                  value: i + 1,
                  label: `${i + 1}:00`,
                }))}
              />
            </div>
          </div>
        )}
      </AntdModal>
    </div>
  );
};

export default PackagePage;
