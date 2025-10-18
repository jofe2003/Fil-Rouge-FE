import { useState } from "react";
import { Modal, Button } from "antd";

export default function ExampleModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>
        Abrir Pop-up
      </Button>

      <Modal
        title="Detalhes do Rendez-vous"
        open={isModalOpen}
        onOk={() => setIsModalOpen(false)}
        onCancel={() => setIsModalOpen(false)}
      >
      </Modal>
    </>
  );
}
