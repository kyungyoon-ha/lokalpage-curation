import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Button, Form, message } from "antd";
import PackageBasicInfoForm from "./components/PackageBasicInfoForm";
import PackageMdReasonForm from "./components/PackageMdReasonForm";
import PackageScheduleEditor from "./components/PackageScheduleEditor";
import PackagePayCouponAppealForm from "./components/PackagePayCouponAppealForm";
import BlockEditModal from "./components/BlockEditModal";
import PreviewModal from "./components/PreviewModal";

type ScheduleBlock = {
  id: number;
  name: string;
  day: number;
  start: number;
  end: number;
  type: string;
};

const PackageForm: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);
  const [daysDraft, setDaysDraft] = useState([
    { day: 1, label: "DAY1" },
    { day: 2, label: "DAY2" },
    { day: 3, label: "DAY3" },
  ]);
  const [scheduleDraft, setScheduleDraft] = useState<ScheduleBlock[]>([]);
  const [editingBlock, setEditingBlock] = useState<ScheduleBlock | null>(null);
  const [blockEditModalOpen, setBlockEditModalOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  const handleSave = () => {
    form.validateFields().then(() => {
      message.success(
        id
          ? "수정되었습니다! (실제 저장은 API 연동 필요)"
          : "저장되었습니다! (실제 저장은 API 연동 필요)"
      );
      router.push("/package");
    });
  };

  const addDay = () => {
    const nextDay = daysDraft.length + 1;
    setDaysDraft([...daysDraft, { day: nextDay, label: `DAY${nextDay}` }]);
  };
  const removeDay = (day: number) => {
    if (daysDraft.length <= 1) return;
    setDaysDraft(daysDraft.filter((d) => d.day !== day));
    setScheduleDraft(scheduleDraft.filter((b) => b.day !== day));
  };
  const moveDay = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= daysDraft.length) return;
    const newDays = [...daysDraft];
    const [moved] = newDays.splice(fromIdx, 1);
    newDays.splice(toIdx, 0, moved);
    setDaysDraft(
      newDays.map((d, i) => ({ ...d, day: i + 1, label: `DAY${i + 1}` }))
    );
    const dayMap = newDays.map((d, i) => ({ old: d.day, new: i + 1 }));
    setScheduleDraft(
      scheduleDraft.map((b) => {
        const found = dayMap.find((m) => m.old === b.day);
        return found ? { ...b, day: found.new } : b;
      })
    );
  };
  const addScheduleBlock = (day: number, hour: number) => {
    setEditingBlock({
      id: Date.now(),
      name: "",
      day,
      start: hour,
      end: hour + 1,
      type: "투어",
    });
    setBlockEditModalOpen(true);
  };
  const openBlockEdit = (block: ScheduleBlock) => {
    setEditingBlock(block);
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
  const removeScheduleBlock = (id: number) => {
    const block = scheduleDraft.find((b) => b.id === id);
    if (block) openBlockEdit(block);
  };
  const getPreviewData = () => {
    const values = form.getFieldsValue();
    return {
      ...values,
      schedule: scheduleDraft,
      days: daysDraft,
    };
  };

  if (loading) return <div>로딩 중...</div>;

  return (
    <div style={{ maxWidth: 1200, margin: "40px auto", padding: 0 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 16,
        }}
      >
        <Button type="primary" onClick={() => setPreviewOpen(true)}>
          미리보기
        </Button>
      </div>
      <div style={{ display: "flex", gap: 32 }}>
        <div style={{ flex: 1 }}>
          <Form form={form} layout="vertical">
            <PackageBasicInfoForm />
            <PackageMdReasonForm />
            <PackageScheduleEditor
              daysDraft={daysDraft}
              scheduleDraft={scheduleDraft}
              addDay={addDay}
              removeDay={removeDay}
              moveDay={moveDay}
              addScheduleBlock={addScheduleBlock}
              removeScheduleBlock={removeScheduleBlock}
            />
            <PackagePayCouponAppealForm />
            <Form.Item>
              <Button
                type="primary"
                onClick={handleSave}
                style={{ marginRight: 8 }}
              >
                {id ? "수정" : "저장"}
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
      <BlockEditModal
        open={blockEditModalOpen}
        editingBlock={editingBlock}
        onCancel={() => setBlockEditModalOpen(false)}
        onOk={saveBlockEdit}
        onDelete={deleteBlockEdit}
        onChangeEditingBlock={(block) => setEditingBlock(block)}
        scheduleDraft={scheduleDraft}
        category={form.getFieldValue("category")}
      />
      <PreviewModal
        open={previewOpen}
        onCancel={() => setPreviewOpen(false)}
        packageData={getPreviewData()}
      />
    </div>
  );
};

export default PackageForm;
