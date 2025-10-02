import React from 'react';
import { EXAMPLES } from '../data/exampleData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import Button from './ui/Button';

interface LyricsExamplesProps {
  isOpen: boolean;
  onClose: () => void;
}

const LyricsExamples: React.FC<LyricsExamplesProps> = ({ isOpen, onClose }) => {
  React.useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="examples-title"
    >
      <style>{`.animate-fade-in { animation: fadeIn 0.3s ease-out; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <Card
        className="w-full max-w-3xl h-[90vh] flex flex-col bg-gray-900 border-gray-700"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <CardHeader className="flex-shrink-0">
          <div className="flex justify-between items-center">
            <CardTitle id="examples-title">Lyric Examples</CardTitle>
            <Button
              onClick={onClose}
              className="h-8 w-8 p-0 text-2xl bg-gray-700 hover:bg-gray-600"
              aria-label="Close examples"
            >
              &times;
            </Button>
          </div>
          <CardDescription>See what's possible with different settings.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow overflow-y-auto space-y-8 pr-2">
          {EXAMPLES.map((example, index) => (
            <div key={index} className="p-4 border border-gray-800 rounded-lg bg-gray-950/50">
              <h3 className="text-xl font-bold text-cyan-400 mb-2">{example.title}</h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-xs text-gray-400">
                {Object.entries(example.settings).map(([key, value]) => (
                  <div key={key}>
                    <span className="font-bold text-gray-300">{key}:</span> {value}
                  </div>
                ))}
              </div>
              <div className="font-mono text-sm whitespace-pre-wrap">
                {example.lyrics.split('\n').map((line, i) => {
                  if (line.startsWith('**') && line.endsWith('**')) {
                    return <h4 key={i} className="font-bold text-base mt-3 mb-1 text-cyan-500">{line.slice(2, -2)}</h4>;
                  }
                  return <p key={i} className="leading-relaxed">{line}</p>;
                })}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default LyricsExamples;
