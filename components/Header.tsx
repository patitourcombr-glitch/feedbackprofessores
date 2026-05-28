import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-pati text-white pt-8 pb-10 px-6 rounded-b-[2.5rem] shadow-lg relative overflow-hidden flex flex-col items-center text-center">
      <img 
        src="https://i.ibb.co/0RHMBSRy/patitour-logoo.png" 
        alt="Patitour Logo" 
        referrerPolicy="no-referrer"
        className="h-24 w-auto object-contain mb-3 drop-shadow-md"
      />
      <h1 className="text-2xl font-bold tracking-tight mb-1">PATITOUR</h1>
      <p className="text-xs font-medium tracking-widest opacity-90 uppercase">Turismo Pedagógico & Experiências</p>
    </header>
  );
};