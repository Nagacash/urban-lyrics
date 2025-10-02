import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from './ui/Card';
import Button from './ui/Button';
import Textarea from './ui/Textarea';
import jsPDF from 'jspdf';

interface LyricsEditorProps {
  editedLyrics: string;
  setEditedLyrics: React.Dispatch<React.SetStateAction<string>>;
  songTitle: string;
}

const LyricsEditor: React.FC<LyricsEditorProps> = ({ editedLyrics, setEditedLyrics, songTitle }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (!editedLyrics) return;
    const textToCopy = songTitle ? `Title: ${songTitle}\n\n${editedLyrics}` : editedLyrics;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    if (!editedLyrics) return;

    const doc = new jsPDF();
    const title = songTitle || 'Edited Lyrics';
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text(title, 14, 22);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    
    const margin = 20;
    const usableWidth = doc.internal.pageSize.getWidth() - (margin * 2);
    const splitText = doc.splitTextToSize(editedLyrics, usableWidth);
    
    doc.text(splitText, 14, 35);
    
    doc.save(`${title.toLowerCase().replace(/\s+/g, '_')}_edited.pdf`);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto mt-8">
      <CardHeader>
        <CardTitle>Lyric Editor</CardTitle>
        <CardDescription>Refine and edit your generated lyrics here.</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          value={editedLyrics}
          onChange={(e) => setEditedLyrics(e.target.value)}
          rows={15}
          placeholder="Edit your lyrics..."
          className="text-base leading-relaxed"
        />
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button onClick={handleCopy} className="h-9 px-3 text-sm">
          {copied ? 'Copied!' : 'Copy Edited Text'}
        </Button>
        <Button onClick={handleDownloadPdf} className="h-9 px-3 text-sm">
          Download Edited PDF
        </Button>
      </CardFooter>
    </Card>
  );
};

export default LyricsEditor;