import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from './ui/Card';
import Button from './ui/Button';
import Loader from './ui/Loader';
import jsPDF from 'jspdf';

interface LyricsDisplayProps {
  lyrics: string;
  isLoading: boolean;
  error: string | null;
  songTitle: string;
  isTitleLoading: boolean;
  titleError: string | null;
  onGenerateTitle: () => void;
}

const LyricsDisplay: React.FC<LyricsDisplayProps> = ({
  lyrics,
  isLoading,
  error,
  songTitle,
  isTitleLoading,
  titleError,
  onGenerateTitle,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (!lyrics) return;
    const textToCopy = songTitle ? `Title: ${songTitle}\n\n${lyrics}` : lyrics;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    if (!lyrics) return;

    const doc = new jsPDF();
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    const title = songTitle || 'Generated Lyrics';
    doc.text(title, 14, 22);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    let y = 35;
    const margin = 20;
    const pageHeight = doc.internal.pageSize.getHeight();
    const usableWidth = doc.internal.pageSize.getWidth() - (margin * 2);
    
    const lines = lyrics.split('\n');
    
    lines.forEach(line => {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      
      const trimmedLine = line.trim();
      
      if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        y += 7;
        doc.text(trimmedLine.slice(2, -2), 14, y);
        y += 8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(11);
      } else if (trimmedLine === '') {
        y += 5;
      } else {
        const splitText = doc.splitTextToSize(trimmedLine, usableWidth);
        doc.text(splitText, 14, y);
        y += (splitText.length * 7);
      }
    });
    
    doc.save(`${title.toLowerCase().replace(/\s+/g, '_')}.pdf`);
  };
  
  const formattedLyrics = React.useMemo(() => {
    if (!lyrics) return null;
    return lyrics.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <h4 key={index} className="font-bold text-lg mt-4 mb-2 text-cyan-400">{line.slice(2, -2)}</h4>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <p key={index} className="leading-loose">{line}</p>;
    });
  }, [lyrics]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[200px]">
          <Loader />
          <p className="mt-4 text-gray-400">Crafting your lyrics...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center text-red-400 p-4 min-h-[200px] flex flex-col justify-center">
          <p className="font-bold">Something went wrong:</p>
          <p>{error}</p>
        </div>
      );
    }

    if (!lyrics) {
      return (
        <div className="text-center text-gray-500 min-h-[200px] flex items-center justify-center">
          <p>Your generated lyrics will appear here.</p>
        </div>
      );
    }

    return (
      <div className="text-base">
        {formattedLyrics}
      </div>
    );
  };

  return (
    <Card className="w-full max-w-2xl mx-auto mt-8">
      <CardHeader className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-2">
        <div>
          <CardTitle>{songTitle || 'Generated Lyrics'}</CardTitle>
          {titleError && <p className="text-sm text-red-400 mt-1">{titleError}</p>}
        </div>
        {lyrics && !isLoading && !error && !songTitle && (
            <Button onClick={onGenerateTitle} disabled={isTitleLoading} className="h-9 px-3 text-sm w-full sm:w-auto">
                {isTitleLoading ? 'Generating...' : 'Generate Title'}
            </Button>
        )}
      </CardHeader>
      <CardContent className="relative min-h-[200px]">
        {renderContent()}
      </CardContent>
      {lyrics && !isLoading && !error && (
        <CardFooter className="flex flex-col sm:flex-row justify-end gap-2">
            <Button onClick={handleCopy} className="h-9 px-3 text-sm w-full sm:w-auto">
                {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button onClick={handleDownloadPdf} className="h-9 px-3 text-sm w-full sm:w-auto">
              Download PDF
            </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default LyricsDisplay;