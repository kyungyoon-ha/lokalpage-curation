import { Button, Space, Table } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { makeColumn } from "./utils/makeColumn";
import { css } from "@emotion/react";

const PackageList = () => {
  const router = useRouter();

  const columns = makeColumn(router);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["packages"],
    queryFn: () =>
      fetch("http://localhost:3000/api/packages").then((res) => res.json()),
  });

  const packages = data?.data;
  if (isError) return <div>데이터를 불러올 수 없습니다.</div>;
  if (!packages) return <div>패키지가 없습니다.</div>;

  return (
    <div css={WrapperCSS}>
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
        dataSource={packages}
        bordered
        pagination={{ pageSize: 50 }}
        loading={isLoading}
        size="small"
      />
    </div>
  );
};

export default PackageList;
const WrapperCSS = css`
  max-width: 1200px;
  margin: 40px auto;
  padding: 24px;
`;
