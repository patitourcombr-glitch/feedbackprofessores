import React from 'react';

interface NpsScaleProps {
  value: number | null;
  onChange: (val: number) => void;
}

export const NpsScale: React.FC<NpsScaleProps> = ({ value, onChange }) => {
  return (
    <div className="mb-8 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
      <h3 className="text-md font-semibold text-gray-800 mb-4 leading-snug">
        Qual a probabilidade de você recomendar a Patitour para outros colegas ou para a sua escola no futuro? <span className="text-red-500">*</span>
      </h3>
      
      <div className="flex flex-wrap justify-center gap-2 mb-2">
        {Array.from({ length: 11 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i)}
            className={`w-10 h-12 rounded-lg text-sm font-bold transition-all transform active:scale-95 ${
              value === i 
                ? 'bg-pati text-white shadow-md scale-110' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {i}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 font-medium px-1">
        <span>0 - Nada Provável</span>
        <span>10 - Com Certeza</span>
      </div>
    </div>
  );
};