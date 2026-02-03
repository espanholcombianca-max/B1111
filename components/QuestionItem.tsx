
import React from 'react';
import { Check, X } from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import { Question } from '../types';

interface QuestionItemProps {
  question: Question;
  index: number;
  selectedOption: string;
  onSelect: (value: string) => void;
  showResults: boolean;
}

const QuestionItem: React.FC<QuestionItemProps> = ({ question, index, selectedOption, onSelect, showResults }) => {
  const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
  const isCorrect = selectedOption === question.correctAnswer;

  return (
    <div className="mb-10 p-4 border-b border-gray-50 last:border-0">
      <div className="flex items-start space-x-3">
        <span className="font-lora text-[15px] font-bold mt-1">{letters[index]})</span>
        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-4">
            <AudioPlayer url={question.audioUrl} />
            <p className="text-[15px] font-lora">{question.sentence}</p>
          </div>

          <div className="grid gap-3 pl-2">
            {question.options.map((option) => (
              <label key={option} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name={`q-${question.id}`}
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => !showResults && onSelect(option)}
                  disabled={showResults}
                  className="w-4 h-4 text-[#0b5394] accent-[#0b5394]"
                />
                <span className="text-[15px] font-lora">{option}</span>
                
                {showResults && selectedOption === option && (
                   isCorrect ? (
                     <Check className="text-green-600" size={18} />
                   ) : (
                     <X className="text-red-500" size={18} />
                   )
                )}
                {showResults && option === question.correctAnswer && !isCorrect && (
                   <span className="text-[#0b5394] font-bold text-[15px] ml-2">← Respuesta correcta</span>
                )}
              </label>
            ))}
          </div>

          {showResults && selectedOption && (
            <div className="mt-4 pt-4 border-t border-gray-50 animate-fade-in">
              <p className={`text-[13px] font-lora font-bold mb-1 ${isCorrect ? 'text-[#176722]' : 'text-[#000000]'}`}>
                {isCorrect ? '¡Muy bien!' : '¡Ups!'}
              </p>
              <p className="text-[13px] font-lora text-gray-700">
                {question.comment}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionItem;
