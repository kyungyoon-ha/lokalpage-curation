import { Flex, Spin, Typography } from "antd";
import { css } from "@emotion/react";

const FallbackSuspense = () => {
  return (
    <Flex css={WrapperCSS} vertical gap={16}>
      <Spin />
      <Typography>
        잠시만 기다려주세요.
        <br />
        데이터를 불러오고 있습니다.
      </Typography>
    </Flex>
  );
};

export default FallbackSuspense;

const WrapperCSS = css`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
`;
