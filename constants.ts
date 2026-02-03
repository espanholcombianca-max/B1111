
import { Question, FlashcardData } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'a',
    audioUrl: 'audio/1a.mp3',
    sentence: 'Este ___ iré de nuevo a España.',
    options: ['anio', 'anho', 'año'],
    correctAnswer: 'año',
    comment: 'O som que conhecemos no português representado por "NH", que aparece na palavra "sonho", é representado em espanhol por "Ñ".'
  },
  {
    id: 'b',
    audioUrl: 'audio/1b.mp3',
    sentence: '¿A quién vas a ___?',
    options: ['iamar', 'djamar', 'llamar'],
    correctAnswer: 'llamar',
    comment: 'Em espanhol, o encontro de letras "LL" pode reproduzir alguns sons diferentes a depender do país. Na palavra "LLUVIA", algumas das possibilidades são sons como “shuvia”, “djuvia”, “juvia”, “iuvia” ou “lhuvia”.'
  },
  {
    id: 'c',
    audioUrl: 'audio/1c.mp3',
    sentence: 'El ____ en piedra es un plato típico chileno.',
    options: ['tiantio', 'chancho', 'tchantcho'],
    correctAnswer: 'chancho',
    comment: 'O som que ouvimos na palavra "TCHAU" (em português) equivale ao som que em espanhol é representado por "CH", como na palavra "CHAU".'
  },
  {
    id: 'd',
    audioUrl: 'audio/1d.mp3',
    sentence: 'Es muy ___.',
    options: ['caro', 'carro', 'calo'],
    correctAnswer: 'caro',
    comment: 'Em espanhol existem dois sons produzidos pela letra R. Se ela estiver sozinha, como na palavra "CARIÑO", o som será suave; se ela for dupla, como na palavra "CARRITO", o som será forte.'
  },
  {
    id: 'e',
    audioUrl: 'audio/1e.mp3',
    sentence: '_____ escuché algo tan bello.',
    options: ['Ramás', 'Hamás', 'Jamás'],
    correctAnswer: 'Jamás',
    comment: 'Esse som que sai pela garganta como se fosse um ar livre, ou como se fosse o som que ouvimos na palavra "MACARRÃO" do português, em espanhol é representado pela letra J ou pelos encontros de letras "GE" e "GI".'
  },
  {
    id: 'f',
    audioUrl: 'audio/1f.mp3',
    sentence: '_____ viene muita gente.',
    options: ['Manhãna', 'Mañana', 'Maniana'],
    correctAnswer: 'Mañana',
    comment: 'O som que conhecemos no português representado por "NH", que aparece na palavra "sonho", é representado em espanhol por "Ñ".'
  },
  {
    id: 'g',
    audioUrl: 'audio/1g.mp3',
    sentence: 'Mi padre dice que cada una de mis pecas es un beso de un ___.',
    options: ['ángel', 'ánrrel', 'ánhel'],
    correctAnswer: 'ángel',
    comment: 'Esse som que sai pela garganta como se fosse um ar livre, ou como se fosse o som que ouvimos na palavra "MACARRÃO" do português, em espanhol é representado pela letra J ou pelos encontros de letras "GE" e "GI".'
  }
];

export const FLASHCARDS: FlashcardData[] = [
  { front: 'Cuchillo afilado.', back: 'Cuchillo afilado.', portuguese: 'Faca afiada.', audioUrl: 'audio/flashcard1.mp3' },
  { front: 'El cartero siempre toca nuestro timbre al repartir la correspondencia.', back: 'El cartero siempre toca nuestro timbre al repartir la correspondencia.', portuguese: 'O carteiro toca sempre a nossa campainha quando entrega o correio.', audioUrl: 'audio/flashcard2.mp3' },
  { front: 'El pediatra dijo que la enfermedad del niño no era importante.', back: 'El pediatra dijo que la enfermedad del niño no era importante.', portuguese: 'O pediatra disse que a doença do menino não era grave.', audioUrl: 'audio/flashcard3.mp3' },
  { front: 'La puerta se cerró con el viento.', back: 'La puerta se cerró con el viento.', portuguese: 'A porta se fechou com o vento.', audioUrl: 'audio/flashcard4.mp3' },
  { front: 'Los niños corrían alrededor del árbol.', back: 'Los niños corrían alrededor del árbol.', portuguese: 'As crianças corriam em volta da árvore.', audioUrl: 'audio/flashcard5.mp3' },
  { front: 'Mantener la calma.', back: 'Mantener la calma.', portuguese: 'Manter a calma.', audioUrl: 'audio/flashcard6.mp3' },
  { front: 'Me he enterado leyendo el periódico.', back: 'Me he enterado leyendo el periódico.', portuguese: 'Fiquei sabendo ao ler o jornal.', audioUrl: 'audio/flashcard7.mp3' },
  { front: 'Reloj de pared.', back: 'Reloj de pared.', portuguese: 'Relógio de parede.', audioUrl: 'audio/flashcard8.mp3' },
  { front: 'Siguiendo la receita, debería tardar en cocinarse sobre ocho minutos.', back: 'Siguiendo la receta, debería tardar en cocinarse sobre ocho minutos.', portuguese: 'Seguindo a receita, deveria demorar cerca de oito minutos para cozinhar.', audioUrl: 'audio/flashcard9.mp3' },
  { front: 'Te deseo salud.', back: 'Te deseo salud.', portuguese: 'Te desejo saúde.', audioUrl: 'audio/flashcard10.mp3' }
];
