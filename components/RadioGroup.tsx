import React from 'react';

interface RadioGroupProps {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange,
  required = false
}) => {
  return (
    <div className="mb-8 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
      <h3 className="text-md font-semibold text-gray-800 mb-3 leading-snug">
        {label} {required && <span className="text-red-500">*</span>}
      </h3>
      <div className="space-y-2">
        {options.map((option) => (
          <label 
            key={option} 
            className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
              value === option 
                ? 'bg-pati-bg border-pati text-pati-dark font-medium' 
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              className="w-5 h-5 text-pati focus:ring-pati accent-pati"
            />
            <span className="ml-3 text-sm">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};