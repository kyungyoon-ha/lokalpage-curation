import React from "react";
import { Button, Card } from "antd";

type ScheduleBlock = {
  id: number;
  name: string;
  day: number;
  start: number;
  end: number;
  type: string;
};

type DayDraft = { day: number; label: string };

type Props = {
  daysDraft: DayDraft[];
  scheduleDraft: ScheduleBlock[];
  addDay: () => void;
  removeDay: (day: number) => void;
  moveDay: (fromIdx: number, toIdx: number) => void;
  addScheduleBlock: (day: number, hour: number) => void;
  removeScheduleBlock: (id: number) => void;
};

const CATEGORY_COLORS: Record<string, string> = {
  투어: "#90caf9",
  마사지: "#a5d6a7",
  픽드랍: "#ffcc80",
  이유: "#bdbdbd",
  "이유(기타)": "#bdbdbd",
  비행: "#ffd54f",
  숙소: "#ce93d8",
};

const PackageScheduleEditor: React.FC<Props> = ({
  daysDraft,
  scheduleDraft,
  addDay,
  removeDay,
  moveDay,
  addScheduleBlock,
  removeScheduleBlock,
}) => (
  <Card bordered style={{ marginBottom: 24 }}>
    <h4>일정표</h4>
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
        <div style={{ width: 60, textAlign: "center", background: "#fafafa" }}>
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
                          background: CATEGORY_COLORS[block.type] || "#e0e0e0",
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
                            color:
                              block.type === "투어"
                                ? "#1976d2"
                                : block.type === "마사지"
                                  ? "#388e3c"
                                  : block.type === "픽드랍"
                                    ? "#ef6c00"
                                    : block.type === "비행"
                                      ? "#fbc02d"
                                      : block.type === "숙소"
                                        ? "#8e24aa"
                                        : "#616161",
                            marginLeft: 4,
                          }}
                        >
                          {block.type}
                        </span>
                      </div>
                    )
                )}
                {/* 일정이 이미 있으면 + 버튼 비활성화/숨김 */}
                {blocks.length === 0 && (
                  <Button
                    size="small"
                    type="text"
                    style={{ fontSize: 11, padding: 0, color: "#1976d2" }}
                    onClick={() => addScheduleBlock(d.day, hour)}
                  >
                    +
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
    <div style={{ color: "#888", fontSize: 13 }}>
      DAY 추가/삭제, 순서 변경, 셀 클릭 시 일정 추가, 블록 클릭 시 삭제
    </div>
  </Card>
);

export default PackageScheduleEditor;
