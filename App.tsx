import React, { useState, useCallback } from 'react';
import { getLseWordOrder } from './services/geminiService';
import type { Sign } from './types';
import Loader from './components/Loader';
import ResultsDisplay from './components/ResultsDisplay';

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [signs, setSigns] = useState<Sign[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputText.trim();
    if (!trimmedInput) {
        setSigns([]);
        setError(null);
        return;
    }

    setIsLoading(true);
    setError(null);
    setSigns([]);

    try {
      const words = await getLseWordOrder(trimmedInput);
      const newSigns = words.map(word => ({
        word: word,
      }));
      setSigns(newSigns);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ha ocurrido un error inesperado.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100 flex flex-col items-center justify-center p-4 font-sans">
      <main className="w-full max-w-2xl mx-auto">
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-200/50 p-6 sm:p-10">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
              Traductor de Frases a LSE
            </h1>
            <p className="mt-3 text-slate-600">
              Escribe una frase y la IA la convertirá en una secuencia de signos.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ej: mi casa está sucia y es de color verde..."
              className="flex-grow w-full px-4 py-3 text-lg bg-white border-2 border-slate-200 rounded-lg focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition duration-300 resize-none"
              rows={3}
              aria-label="Frase a traducir"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 active:bg-indigo-800 transition duration-300 transform hover:-translate-y-0.5 disabled:bg-indigo-400 disabled:cursor-not-allowed disabled:transform-none"
            >
              <SearchIcon />
              <span>{isLoading ? 'Traduciendo...' : 'Traducir'}</span>
            </button>
          </form>

          <div className="mt-8 min-h-[200px] flex items-center justify-center">
            {isLoading ? (
              <Loader text="La IA está ordenando la frase..." />
            ) : error ? (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-center text-red-700">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            ) : (
               <ResultsDisplay signs={signs} />
            )}
          </div>
        </div>
        <footer className="text-center mt-6 text-sm text-slate-500">
          <p>
            Imágenes proporcionadas por{' '}
            <a
              href="https://fundacioncnse-dilse.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              DILSE
            </a>
            . Orden de signos por Gemini.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
