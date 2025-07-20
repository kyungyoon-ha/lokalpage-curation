import React, { useState } from "react";
import { useRouter } from "next/router";
import styled from "@emotion/styled";

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  margin-right: 16px;
`;

const Header: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  console.log(sidebarOpen);

  return (
    <HeaderContainer>
      <MenuButton onClick={() => setSidebarOpen(true)} aria-label="메뉴 열기">
        ☰
      </MenuButton>
      <span style={{ cursor: "pointer" }} onClick={() => router.push("/")}>
        LOKALPAGE CURATION
      </span>
    </HeaderContainer>
  );
};

export default Header;
