import { useState } from 'react';

import { Dialog } from 'primereact/dialog';

const OtherBrowser = () => {
  const [visible, setVisible] = useState(true);
  return (
    <Dialog
      header="Browser não suportado"
      onHide={() => {
        setVisible(visible => !visible);
      }}
      visible={visible}
      className="max-w-2xl"
    >
      <div className="flex flex-col gap-4">
        <span>
          O navegador detectado não é suportado. Por favor, faça o acesso com o
          navegador <b>Google Chrome</b> ou <b>Mozilla Firefox</b> para usar a
          extensão de assinatura digital.
        </span>
      </div>
    </Dialog>
  );
};

export default OtherBrowser;
