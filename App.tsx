
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LyricsForm from './components/LyricsForm';
import LyricsDisplay from './components/LyricsDisplay';
import LyricsEditor from './components/LyricsEditor'; // Import the new component
import { LyricsOptions } from './types';
import { generateLyrics, generateSongTitle } from './services/geminiService';
import { STRUCTURES, LANGUAGES, PERSONAS, RHYME_SCHEMES, BEATS, VIBES, AVAILABLE_LANGUAGES } from './constants';
import CookieBanner from './components/CookieBanner';

const App: React.FC = () => {
  const [options, setOptions] = React.useState<LyricsOptions>({
    topic: 'A summer night in Miami',
    language: LANGUAGES[0].value,
    language1: AVAILABLE_LANGUAGES[0].value,
    language2: AVAILABLE_LANGUAGES[1].value,
    structure: STRUCTURES[0].value,
    rhymeScheme: RHYME_SCHEMES[0].value,
    persona: PERSONAS[0].value,
    beat: BEATS[0].value,
    vibe: VIBES[0].value,
  });

  const [lyrics, setLyrics] = React.useState<string>('');
  const [editedLyrics, setEditedLyrics] = React.useState<string>(''); // State for the editor
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  const [songTitle, setSongTitle] = React.useState<string>('');
  const [isTitleLoading, setIsTitleLoading] = React.useState<boolean>(false);
  const [titleError, setTitleError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setLyrics('');
    setEditedLyrics(''); // Reset edited lyrics
    setSongTitle(''); // Reset title when generating new lyrics

    try {
      const generated = await generateLyrics(options);
      setLyrics(generated);
      // Remove markdown for the editor to make it clean for editing
      const cleanLyricsForEditor = generated.replace(/\*\*/g, '');
      setEditedLyrics(cleanLyricsForEditor);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateTitle = async () => {
    if (!lyrics) return;
    setIsTitleLoading(true);
    setTitleError(null);
    try {
      const title = await generateSongTitle(options.topic, lyrics);
      setSongTitle(title);
    } catch (err) {
      setTitleError('Failed to generate a title.');
    } finally {
      setIsTitleLoading(false);
    }
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <LyricsForm
          options={options}
          setOptions={setOptions}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <LyricsDisplay
          lyrics={lyrics}
          isLoading={isLoading}
          error={error}
          songTitle={songTitle}
          isTitleLoading={isTitleLoading}
          titleError={titleError}
          onGenerateTitle={handleGenerateTitle}
        />
        {/* Conditionally render the editor */}
        {lyrics && !isLoading && !error && (
            <LyricsEditor
                editedLyrics={editedLyrics}
                setEditedLyrics={setEditedLyrics}
                songTitle={songTitle}
            />
        )}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default App;