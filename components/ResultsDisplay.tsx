import React from 'react';
import type { Sign } from '../types';
import SignImage from './SignImage';

interface ResultsDisplayProps {
  signs: Sign[];
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ signs }) => {
  if (signs.length === 0) {
    return (
       <div className="mt-8 p-6 border-2 border-dashed border-slate-300 rounded-lg text-center text-slate-500">
        <p>La secuencia de signos aparecerá aquí.</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
        <h2 className="text-lg font-semibold text-slate-700 mb-4 text-center">Secuencia de Signos Propuesta</h2>
        <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
                {signs.map((sign, index) => (
                    <SignImage key={`${sign.word}-${index}`} word={sign.word} />
                ))}
            </div>
             <div className="absolute top-0 bottom-4 -right-6 flex items-center justify-center text-slate-400 text-xs font-bold animate-pulse hidden md:flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
                SCROLL
            </div>
        </div>
    </div>
  );
};

export default ResultsDisplay;
