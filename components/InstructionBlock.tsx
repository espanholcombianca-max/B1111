
import React from 'react';

interface InstructionBlockProps {
  esText: string;
  ptText: string;
}

const InstructionBlock: React.FC<InstructionBlockProps> = ({ esText, ptText }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 border-b border-gray-100 pb-8">
      <div className="flex flex-col space-y-3">
        <div className="flex items-center space-x-2">
          <img src="https://flagcdn.com/w40/ar.png" alt="Argentina" className="w-6 h-auto shadow-sm" />
          <h3 className="text-[15px] font-lora font-bold">Instrucciones</h3>
        </div>
        <p className="text-[15px] font-lora text-[#000000] leading-relaxed">
          {esText}
        </p>
      </div>
      <div className="flex flex-col space-y-3">
        <div className="flex items-center space-x-2">
          <img src="https://flagcdn.com/w40/br.png" alt="Brasil" className="w-6 h-auto shadow-sm" />
          <h3 className="text-[15px] font-lora font-bold">Instruções</h3>
        </div>
        <p className="text-[15px] font-lora text-[#000000] leading-relaxed">
          {ptText}
        </p>
      </div>
    </div>
  );
};

export default InstructionBlock;
