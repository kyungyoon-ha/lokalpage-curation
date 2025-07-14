import React from "react";
import styled from "@emotion/styled";

const FooterContainer = styled.footer`
  width: 100vw;
  min-width: 320px;
  padding: 16px 0;
  background: #222;
  color: #fff;
  text-align: center;
  font-size: 1rem;
`;

const Footer: React.FC = () => (
  <FooterContainer>© 2024 Lokalpage. All rights reserved.</FooterContainer>
);

export default Footer;
