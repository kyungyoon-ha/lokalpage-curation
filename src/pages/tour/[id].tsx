const TourEditPage = () => {
  return <div>TourEditPage</div>;
};

export default TourEditPage;
// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/router";
// import { pricePolicies } from "../../data/pricePolicies";
// import {
//   Card,
//   Form,
//   Input,
//   Button,
//   Select,
//   InputNumber,
//   Space,
//   message,
// } from "antd";
// import type { PriceOption } from "../../data/pricePolicies";

// const { Option } = Select;

// const categoryOptions = [
//   "투어",
//   "마사지",
//   "호핑",
//   "다이빙",
//   "라운지",
//   "페리",
//   "기타",
// ];
// const regionOptions = ["세부", "보홀", "릴라", "발리", "육상", "기타"];

// interface TourFormValues {
//   product: string;
//   category: string;
//   region: string;
//   description: string;
//   startTime?: string;
//   duration?: number;
//   includes?: string;
//   excludes?: string;
//   days?: string;
// }

// const defaultOption = (): PriceOption => ({
//   label: "",
//   type: "",
//   minPax: undefined,
//   maxPax: undefined,
//   price: { krw: 0, peso: undefined },
// });

// const TourEditPage = () => {
//   const router = useRouter();
//   const { id } = router.query;
//   const tour = pricePolicies.find((p) => String(p.id) === String(id));
//   const [form] = Form.useForm();

//   // 모든 필드 useState로 관리, 초기값은 null
//   const [formValues, setFormValues] = useState<TourFormValues | null>(null);
//   const [options, setOptions] = useState<PriceOption[]>([]);

//   useEffect(() => {
//     if (id && tour) {
//       setFormValues({
//         product: tour.product || "",
//         category: tour.category || "",
//         region: tour.region || "",
//         description: tour.description || "",
//         startTime: tour.startTime || "",
//         duration: tour.duration || undefined,
//         includes: tour.includes?.join(", ") || "",
//         excludes: tour.excludes?.join(", ") || "",
//         days: tour.days?.join(", ") || "",
//       });
//       setOptions(tour.options || [defaultOption()]);
//     }
//   }, [id, tour]);

//   useEffect(() => {
//     if (formValues) {
//       form.setFieldsValue(formValues);
//     }
//   }, [formValues, form]);

//   if (!id || !tour || !formValues) return null;

//   const onFinish = () => {
//     message.success("저장되었습니다 (console.log로 출력)");
//     const daysArr = formValues?.days
//       ? formValues.days
//           .split(",")
//           .map((d: string) => d.trim())
//           .filter(Boolean)
//       : undefined;
//     console.log({ ...formValues, days: daysArr, options });
//   };

//   const handleOptionChange = (
//     idx: number,
//     key: keyof PriceOption | "krw" | "peso",
//     value: unknown
//   ) => {
//     setOptions((prev) => {
//       const next = [...prev];
//       if (key === "krw" || key === "peso") {
//         next[idx].price = { ...next[idx].price, [key]: value };
//       } else {
//         (next[idx] as Record<string, unknown>)[key] = value;
//       }
//       return next;
//     });
//   };

//   const addOption = () => setOptions((prev) => [...prev, defaultOption()]);
//   const removeOption = (idx: number) =>
//     setOptions((prev) =>
//       prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
//     );

//   return (
//     <div style={{ maxWidth: 700, margin: "40px auto", padding: 24 }}>
//       <Card title="투어 상품 수정" style={{ marginBottom: 32 }}>
//         <Form
//           form={form}
//           layout="vertical"
//           initialValues={formValues}
//           onValuesChange={(_, all) => setFormValues(all)}
//           onFinish={onFinish}
//         >
//           <Form.Item
//             label="상품명"
//             name="product"
//             rules={[{ required: true, message: "상품명을 입력하세요." }]}
//           >
//             <Input />
//           </Form.Item>
//           <Form.Item
//             label="카테고리"
//             name="category"
//             rules={[{ required: true, message: "카테고리를 선택하세요." }]}
//           >
//             <Select>
//               {categoryOptions.map((c) => (
//                 <Option key={c}>{c}</Option>
//               ))}
//             </Select>
//           </Form.Item>
//           <Form.Item
//             label="지역"
//             name="region"
//             rules={[{ required: true, message: "지역을 선택하세요." }]}
//           >
//             <Select>
//               {regionOptions.map((r) => (
//                 <Option key={r}>{r}</Option>
//               ))}
//             </Select>
//           </Form.Item>
//           <Form.Item label="설명" name="description">
//             <Input.TextArea rows={2} />
//           </Form.Item>
//           <Space size={16} style={{ display: "flex", marginBottom: 8 }}>
//             <Form.Item label="시작시간" name="startTime" style={{ flex: 1 }}>
//               <Input placeholder="예: 08:00" />
//             </Form.Item>
//             <Form.Item
//               label="소요시간(시간)"
//               name="duration"
//               style={{ flex: 1 }}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Space>
//           <Form.Item label="포함" name="includes">
//             <Input placeholder=",로 구분 (예: 가이드, 점심, 장비)" />
//           </Form.Item>
//           <Form.Item label="불포함" name="excludes">
//             <Input placeholder=",로 구분 (예: 개인경비, 팁)" />
//           </Form.Item>
//           <Form.Item label="일정" name="days">
//             <Input placeholder=",로 구분 (예: DAY1, DAY2, DAY3)" />
//           </Form.Item>

//           <div style={{ margin: "24px 0 8px 0", fontWeight: 600 }}>
//             옵션/가격
//           </div>
//           {options &&
//             options.map((opt, idx) => (
//               <Space
//                 key={idx}
//                 style={{ display: "flex", marginBottom: 8 }}
//                 align="start"
//               >
//                 <Input
//                   placeholder="옵션명"
//                   value={opt.label}
//                   onChange={(e) =>
//                     handleOptionChange(idx, "label", e.target.value)
//                   }
//                   style={{ width: 120 }}
//                 />
//                 <Input
//                   placeholder="유형"
//                   value={opt.type}
//                   onChange={(e) =>
//                     handleOptionChange(idx, "type", e.target.value)
//                   }
//                   style={{ width: 80 }}
//                 />
//                 <InputNumber
//                   placeholder="최소"
//                   value={opt.minPax}
//                   onChange={(v) => handleOptionChange(idx, "minPax", v)}
//                   style={{ width: 60 }}
//                   min={1}
//                 />
//                 <InputNumber
//                   placeholder="최대"
//                   value={opt.maxPax}
//                   onChange={(v) => handleOptionChange(idx, "maxPax", v)}
//                   style={{ width: 60 }}
//                   min={1}
//                 />
//                 <InputNumber
//                   placeholder="₩"
//                   value={opt.price.krw}
//                   onChange={(v) => handleOptionChange(idx, "krw", v)}
//                   style={{ width: 100 }}
//                   min={0}
//                 />
//                 <InputNumber
//                   placeholder="₱"
//                   value={opt.price.peso}
//                   onChange={(v) => handleOptionChange(idx, "peso", v)}
//                   style={{ width: 80 }}
//                   min={0}
//                 />
//                 <Button
//                   danger
//                   onClick={() => removeOption(idx)}
//                   disabled={options.length === 1}
//                 >
//                   삭제
//                 </Button>
//               </Space>
//             ))}
//           <Button
//             type="dashed"
//             onClick={addOption}
//             style={{ width: 120, marginBottom: 16 }}
//           >
//             + 옵션 추가
//           </Button>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" style={{ width: 120 }}>
//               저장
//             </Button>
//             <Button style={{ marginLeft: 16 }} onClick={() => router.back()}>
//               취소
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default ;
