const TourListPage = () => {
  return <div>TourListPage</div>;
};

export default TourListPage;

// import React from "react";
// import { pricePolicies } from "../data/pricePolicies";
// import { Table } from "antd";
// import type { ColumnsType } from "antd/es/table";
// import Link from "next/link";

// const columns: ColumnsType<(typeof pricePolicies)[0]> = [
//   {
//     title: "ID",
//     dataIndex: "id",
//     key: "id",
//     width: 60,
//     align: "center",
//   },
//   {
//     title: "상품명",
//     dataIndex: "product",
//     key: "product",
//     width: 120,
//     render: (text, record) => (
//       <Link
//         href={`/tour/${record.id}`}
//         style={{ fontWeight: 700, color: "#1677ff" }}
//       >
//         {text}
//       </Link>
//     ),
//   },
//   {
//     title: "카테고리",
//     dataIndex: "category",
//     key: "category",
//     width: 90,
//   },
//   {
//     title: "지역",
//     dataIndex: "region",
//     key: "region",
//     width: 90,
//   },
//   {
//     title: "설명",
//     dataIndex: "description",
//     key: "description",
//     width: 200,
//     ellipsis: true,
//   },
//   {
//     title: "시작시간",
//     dataIndex: "startTime",
//     key: "startTime",
//     width: 80,
//     align: "center",
//     render: (text) => text || "-",
//   },
//   {
//     title: "소요시간(시간)",
//     dataIndex: "duration",
//     key: "duration",
//     width: 80,
//     align: "center",
//     render: (text) => text || "-",
//   },
//   {
//     title: "포함",
//     dataIndex: "includes",
//     key: "includes",
//     width: 140,
//     render: (arr) => arr?.join(", ") || "-",
//   },
//   {
//     title: "불포함",
//     dataIndex: "excludes",
//     key: "excludes",
//     width: 120,
//     render: (arr) => arr?.join(", ") || "-",
//   },
//   // {
//   //   title: "옵션/가격",
//   //   dataIndex: "options",
//   //   key: "options",
//   //   width: 200,
//   //   render: (options: (typeof pricePolicies)[0]["options"]) => (
//   //     <div>
//   //       {options.map(
//   //         (opt: (typeof pricePolicies)[0]["options"][0], idx: number) => (
//   //           <div key={idx} style={{ marginBottom: 4 }}>
//   //             <b>{opt.label}</b>: {opt.price.krw.toLocaleString()}원
//   //             {opt.price.peso && ` / ${opt.price.peso.toLocaleString()}페소`}
//   //           </div>
//   //         )
//   //       )}
//   //     </div>
//   //   ),
//   // },
// ];

// const TourListPage = () => {
//   return (
//     <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
//       <h1
//         style={{
//           fontSize: 28,
//           fontWeight: 700,
//           marginBottom: 24,
//           color: "#222",
//         }}
//       >
//         투어 상품 리스트
//       </h1>
//       <Table
//         columns={columns}
//         dataSource={pricePolicies}
//         rowKey="id"
//         bordered
//         size="middle"
//         scroll={{ x: 1200 }}
//         pagination={{ pageSize: 20 }}
//       />
//     </div>
//   );
// };

// export default TourListPage;
