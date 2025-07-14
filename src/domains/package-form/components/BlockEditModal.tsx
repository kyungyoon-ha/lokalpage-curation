import React, { useState, useMemo, useEffect } from "react";
import { Button, Modal, Input as AntdInput, Select as AntdSelect } from "antd";
import { pricePolicies } from "../../../data/pricePolicies";

const CATEGORY_OPTIONS = [
  { value: "투어", label: "투어" },
  { value: "마사지", label: "마사지" },
  { value: "픽드랍", label: "픽드랍" },
  { value: "이유", label: "이유(기타)" },
];

type ScheduleBlock = {
  id: number;
  name: string;
  day: number;
  start: number;
  end: number;
  type: string;
  tourId?: number;
};

type Props = {
  open: boolean;
  editingBlock: ScheduleBlock | null;
  onCancel: () => void;
  onOk: () => void;
  onDelete: () => void;
  onChangeEditingBlock: (block: ScheduleBlock) => void;
  scheduleDraft: ScheduleBlock[];
  category?: string;
};

const BlockEditModal: React.FC<Props> = ({
  open,
  editingBlock,
  onCancel,
  onOk,
  onDelete,
  onChangeEditingBlock,
  scheduleDraft,
  category: propCategory,
}) => {
  // 카테고리 상태: prop이 있으면 고정, 없으면 선택
  const [category, setCategory] = useState<string | undefined>(propCategory);
  const [selectedTourId, setSelectedTourId] = useState<number | undefined>(
    editingBlock && editingBlock.tourId ? editingBlock.tourId : undefined
  );

  // propCategory가 바뀌면 내부 category도 동기화
  useEffect(() => {
    setCategory(propCategory);
  }, [propCategory]);

  // 카테고리 바뀌면 투어 선택 초기화
  useEffect(() => {
    setSelectedTourId(undefined);
    if (editingBlock) {
      onChangeEditingBlock({
        ...editingBlock,
        tourId: undefined,
        name: "",
        start: 9,
        end: 10,
        type: category || "",
      });
    }
    // eslint-disable-next-line
  }, [category]);

  // 카테고리별 필터링된 투어 리스트
  const filteredTours = useMemo(
    () => pricePolicies.filter((t) => !category || t.category === category),
    [category]
  );

  const handleTourSelect = (tourId: number) => {
    setSelectedTourId(tourId);
    const tour = pricePolicies.find((t) => t.id === tourId);
    if (tour && editingBlock) {
      const startHour = tour.startTime
        ? Number(tour.startTime.split(":")[0])
        : 9;
      const duration = tour.duration || 1;
      onChangeEditingBlock({
        ...editingBlock,
        name: tour.product,
        start: startHour,
        end: startHour + duration,
        type: tour.category,
        tourId: tour.id,
      });
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      onOk={onOk}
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
          onClick={onDelete}
          style={{ float: "left" }}
          hidden={
            !editingBlock ||
            !scheduleDraft.find((b) => b.id === editingBlock.id)
          }
        >
          삭제
        </Button>,
        <Button key="cancel" onClick={onCancel}>
          취소
        </Button>,
        <Button key="ok" type="primary" onClick={onOk}>
          {editingBlock && scheduleDraft.find((b) => b.id === editingBlock.id)
            ? "수정"
            : "추가"}
        </Button>,
      ]}
    >
      {editingBlock && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* 카테고리 선택 드롭다운 (항상 맨 위) */}
          {propCategory ? (
            <AntdInput
              value={propCategory}
              readOnly
              style={{ width: 160, background: "#f5f5f5", fontWeight: 500 }}
            />
          ) : (
            <AntdSelect
              value={category}
              onChange={setCategory}
              style={{ width: 160 }}
              options={CATEGORY_OPTIONS}
              placeholder="카테고리 선택"
            />
          )}
          {/* 투어 선택 드롭다운: 이유(기타)일 때는 숨김 */}
          {category !== "이유" && category !== "이유(기타)" && (
            <AntdSelect
              value={selectedTourId}
              onChange={handleTourSelect}
              style={{ width: 240 }}
              allowClear
              placeholder={category ? `${category} 선택` : "투어/마사지 선택"}
              options={filteredTours.map((t) => ({
                value: t.id,
                label: t.product,
              }))}
              disabled={!category}
            />
          )}
          <AntdInput
            value={editingBlock.name}
            onChange={(e) =>
              onChangeEditingBlock({
                ...editingBlock,
                name: e.target.value,
                type: category || "",
              })
            }
            placeholder="일정명(예: 마사지, 투어 등)"
          />
          {/* 아래쪽 type(카테고리) 드롭다운 제거 */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>시작</span>
            <AntdSelect
              value={editingBlock.start}
              onChange={(v) =>
                onChangeEditingBlock({ ...editingBlock, start: v })
              }
              style={{ width: 80 }}
              options={Array.from({ length: 24 }, (_, i) => ({
                value: i,
                label: `${i}:00`,
              }))}
            />
            <span>~ 종료</span>
            <AntdSelect
              value={editingBlock.end}
              onChange={(v) =>
                onChangeEditingBlock({ ...editingBlock, end: v })
              }
              style={{ width: 80 }}
              options={Array.from({ length: 24 }, (_, i) => ({
                value: i + 1,
                label: `${i + 1}:00`,
              }))}
            />
          </div>
        </div>
      )}
    </Modal>
  );
};

export default BlockEditModal;
