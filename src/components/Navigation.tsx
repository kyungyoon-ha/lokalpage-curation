import React from "react";
import styled from "@emotion/styled";

const Nav = styled.nav`
  width: 100vw;
  min-width: 320px;
  background: #f5f5f5;
  padding: 8px 0;
  display: flex;
  justify-content: center;
  gap: 24px;
  z-index: 99;
`;

const NavLink = styled.a`
  color: #222;
  text-decoration: none;
  font-weight: 500;
  &:hover {
    text-decoration: underline;
  }
`;

const Navigation: React.FC = () => (
  <Nav>
    <NavLink href="/curation">큐레이션</NavLink>
    <NavLink href="/package">패키지</NavLink>
    <NavLink href="/tour">투어</NavLink>
  </Nav>
);

export default Navigation;
