import React from "react";
import { Modal } from "antd";
import PackagePreview from "..";

type PreviewModalProps = {
  open: boolean;
  onCancel: () => void;
  packageData: Package;
};

const PreviewModal: React.FC<PreviewModalProps> = ({ open, onCancel }) => (
  <Modal
    open={open}
    onCancel={onCancel}
    footer={null}
    width={900}
    title="패키지 미리보기"
  >
    <PackagePreview />
  </Modal>
);

export default PreviewModal;
