import React from 'react';
import QRCode from 'react-qr-code';

export const QRCodeGenerator: React.FC = () => {
  const currentUrl = window.location.href;

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg border border-gray-100 max-w-sm mx-auto mt-8">
      <h3 className="text-pati font-bold text-lg mb-4">QR Code para Compartilhar</h3>
      <div className="p-4 bg-white border-4 border-pati rounded-xl mb-2">
        <QRCode
          value={currentUrl}
          size={200}
          fgColor="#325920"
        />
      </div>
      <p className="text-xs text-gray-400 text-center mb-4 break-all font-mono bg-gray-50 p-2 rounded w-full">
        {currentUrl}
      </p>
      <p className="text-center text-sm text-gray-600 mb-4">
        Este código direciona para o link acima. <br/>
        Peça para os monitores mostrarem ou imprima.
      </p>
      <button 
        onClick={() => window.print()}
        className="text-pati font-medium underline text-sm hover:text-pati-dark"
      >
        Imprimir Página
      </button>
    </div>
  );
};