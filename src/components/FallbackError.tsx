import { Flex, Typography } from "antd";
import { css } from "@emotion/react";

const FallbackError = ({ error }: { error: Error }) => {
  return (
    <Flex css={WrapperCSS} vertical gap={16}>
      <Typography>{error.message}</Typography>
    </Flex>
  );
};

export default FallbackError;

const WrapperCSS = css`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
`;
