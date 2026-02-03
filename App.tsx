
import React, { useState } from 'react';
import ActivityHeader from './components/ActivityHeader';
import InstructionBlock from './components/InstructionBlock';
import QuestionItem from './components/QuestionItem';
import Flashcard from './components/Flashcard';
import { QUESTIONS, FLASHCARDS } from './constants';
import { UserAnswers } from './types';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (qId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  return (
    <div className="min-h-screen max-w-5xl mx-auto px-4 pb-24 md:px-8">
      <ActivityHeader />

      <section className="mb-16">
        <h2 className="text-[17px] font-lora font-bold text-[#0b5394] mb-6">1. Escucha e identifica 👂✅</h2>
        
        <InstructionBlock 
          esText="Considera lo que has aprendido sobre el comportamiento de las letras en español. Primero, escucha el audio. Después, selecciona la opción que muestra la escritura correcta de la palabra."
          ptText="Considere o que você aprendeu sobre o comportamento das letras no espanhol. Primeiro, escute o áudio. Depois, selecione a opção que mostra a escrita correta da palavra."
        />

        <div className="bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden px-2 md:px-6">
          {QUESTIONS.map((q, idx) => (
            <QuestionItem 
              key={q.id}
              question={q}
              index={idx}
              selectedOption={answers[q.id] || ''}
              onSelect={(val) => handleSelect(q.id, val)}
              showResults={showResults}
            />
          ))}
        </div>

        {!showResults && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowResults(true)}
              className="px-10 py-3 bg-[#0b5394] text-white rounded-full font-bold shadow-lg hover:bg-[#094175] transition-all transform hover:scale-105 active:scale-95"
            >
              Mostrar respuestas
            </button>
          </div>
        )}
      </section>

      <section className="mt-20 pt-12 border-t-2 border-gray-100">
        <h2 className="text-[17px] font-lora font-bold text-[#0b5394] mb-6">2. Pronuncia y comprueba 🗣️</h2>
        
        <InstructionBlock 
          esText='Ahora, practica tu pronunciación. Primero, lee en voz alta la frase que aparece en la tarjeta. Después, para comprobar si la pronunciaste correctamente, haz click en "Dar la vuelta" para que la tarjeta muestre el audio de un hablante nativo diciendo la frase. En el caso de que no hayas pronunciado bien alguna palabra, no hay problema, ¡intenta nuevamente!'
          ptText='Agora, pratique a sua pronúncia. Primeiro, leia em voz alta a frase que aparece no cartão. Depois, para verificar se pronunciou corretamente, clique em "Dar la vuelta" para que o cartão revele o áudio de um nativo dizendo a frase. Caso não tenha pronunciado bem alguma palavra, não tem problema, tente novamente!'
        />

        <Flashcard cards={FLASHCARDS} />
      </section>
    </div>
  );
};

export default App;
