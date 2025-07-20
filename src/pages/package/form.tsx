import React from "react";
import { Card, Typography } from "antd";

const { Title } = Typography;

const PackageFormPage: React.FC = () => {
  return (
    <div style={{ maxWidth: 1200, margin: "40px auto", padding: 24 }}>
      <Card>
        <Title level={2}>패키지 폼</Title>
        <p>패키지 폼 페이지입니다.</p>
      </Card>
    </div>
  );
};

export default PackageFormPage;
