import React, { useState, useEffect, useMemo } from 'react';
import Loader from './Loader';

interface SignImageProps {
  word: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

const IMAGE_BASE_URL = 'https://fundacioncnse-dilse.org/bddilse/images/stories/';

// Genera variaciones de una palabra (ej: femenino/masculino) para buscar la imagen
const getWordVariations = (word: string): string[] => {
  const lowerWord = word.toLowerCase();
  
  // Casos especiales para palabras con URLs no estándar
  const specialCases: { [key: string]: string } = {
    'ir': 'ir_mon',
    'comprar': 'comprar_bim'
  };

  if (specialCases[lowerWord]) {
    return [specialCases[lowerWord]];
  }

  const variations = [lowerWord];
  
  // Si termina en 'a', prueba con 'o'
  if (lowerWord.endsWith('a')) {
    variations.push(lowerWord.slice(0, -1) + 'o');
  } 
  // Si termina en 'o', prueba con 'a'
  else if (lowerWord.endsWith('o')) {
    variations.push(lowerWord.slice(0, -1) + 'a');
  }
  
  return variations;
};

const SignImage: React.FC<SignImageProps> = ({ word }) => {
  const [status, setStatus] = useState<ImageStatus>('loading');
  const [attemptIndex, setAttemptIndex] = useState(0);

  // Genera una lista de posibles URLs a intentar
  const potentialImageUrls = useMemo(() => {
    const words = getWordVariations(word);
    return words.map(w => `${IMAGE_BASE_URL}${encodeURIComponent(w)}.png`);
  }, [word]);

  // Resetea el estado si la palabra cambia
  useEffect(() => {
    setStatus('loading');
    setAttemptIndex(0);
  }, [word]);

  const handleImageError = () => {
    // Si hay más URLs que intentar, pasa a la siguiente
    if (attemptIndex < potentialImageUrls.length - 1) {
      setAttemptIndex(prev => prev + 1);
    } else {
      // Si no hay más, marca como error
      setStatus('error');
    }
  };

  const currentImageUrl = potentialImageUrls[attemptIndex];

  return (
    <div className="flex-shrink-0 w-48 text-center snap-center">
      <div className="aspect-square w-full bg-white rounded-lg border-2 border-slate-200 shadow-md flex items-center justify-center overflow-hidden p-2">
        {status === 'loading' && <Loader text="" />}
        {status === 'error' && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-semibold text-red-600">No encontrado</p>
          </div>
        )}
        <img
          src={currentImageUrl}
          alt={status === 'loaded' ? `Lengua de signos para: ${word}` : ''}
          className={status === 'loaded' ? 'w-full h-full object-contain' : 'hidden'}
          onLoad={() => setStatus('loaded')}
          onError={handleImageError}
        />
      </div>
      <p className="mt-2 text-sm font-semibold text-slate-700 tracking-wider">{word}</p>
    </div>
  );
};

export default SignImage;