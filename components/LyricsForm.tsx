
// Fix for SpeechRecognition API types which are not included in default TS libs.
interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onend: () => void;
  onerror: (event: any) => void;
  onresult: (event: any) => void;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: { new(): SpeechRecognition };
    webkitSpeechRecognition: { new(): SpeechRecognition };
  }
}

import React from 'react';
import { LyricsOptions } from '../types';
import { LANGUAGES, PERSONAS, STRUCTURES, RHYME_SCHEMES, BEATS, VIBES, AVAILABLE_LANGUAGES } from '../constants';
import Label from './ui/Label';
import Select from './ui/Select';
import Textarea from './ui/Textarea';
import Button from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import LyricsExamples from './LyricsExamples';

interface LyricsFormProps {
  options: LyricsOptions;
  setOptions: React.Dispatch<React.SetStateAction<LyricsOptions>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const MicrophoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="23"></line>
    </svg>
);


const LyricsForm: React.FC<LyricsFormProps> = ({ options, setOptions, onSubmit, isLoading }) => {
  const [showExamples, setShowExamples] = React.useState(false);
  const [isRecording, setIsRecording] = React.useState(false);
  const [recognitionError, setRecognitionError] = React.useState<string | null>(null);
  const recognitionRef = React.useRef<SpeechRecognition | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOptions(prev => ({ ...prev, [name]: value }));
  };

  const isRhymeSchemeDisabled = () => {
    const melodicPersonas = ['travis-scott-trap', 'sza-rnb', 'mary-j-blige-soul', 'bad-bunny-reggaeton'];
    return melodicPersonas.includes(options.persona);
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Sorry, your browser doesn't support speech recognition.");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      return;
    }
    
    setRecognitionError(null);
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      let errorMessage: string;
      switch (event.error) {
        case 'no-speech':
          errorMessage = "Couldn't hear you. Please try speaking clearly.";
          break;
        case 'not-allowed':
          errorMessage = "Microphone access was denied. Please check your browser settings.";
          break;
        default:
          errorMessage = "An error occurred with voice input. Please try again.";
      }
      setRecognitionError(errorMessage);

      // Clear the error message after 5 seconds for a better user experience
      setTimeout(() => setRecognitionError(null), 5000);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setOptions(prev => ({ ...prev, topic: transcript }));
      setRecognitionError(null);
    };

    recognition.start();
  };

  return (
    <>
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-2">
          <div>
            <CardTitle>Create Your Lyrics</CardTitle>
            <CardDescription>Fill out the details below to generate your song.</CardDescription>
          </div>
          <Button
            type="button"
            onClick={() => setShowExamples(true)}
            className="bg-gray-700 hover:bg-gray-600 h-9 px-3 text-sm w-full sm:w-auto sm:flex-shrink-0"
          >
            Show Examples
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="topic">Topic</Label>
                <div className="flex items-center gap-2">
                  {isRecording && <p className="text-sm text-cyan-400">Listening...</p>}
                  <button
                      type="button"
                      onClick={handleVoiceInput}
                      className={`p-1 rounded-full transition-colors ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
                      aria-label={isRecording ? 'Stop recording' : 'Start recording'}
                  >
                      <MicrophoneIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <Textarea
                id="topic"
                name="topic"
                placeholder="e.g., 'A story about overcoming adversity in my city' or click the mic to speak"
                value={options.topic}
                onChange={handleChange}
                required
                rows={3}
              />
              {recognitionError && <p className="text-xs text-red-400 mt-1">{recognitionError}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className={`space-y-2 ${options.language === 'mixed' ? 'md:col-span-1' : 'md:col-span-3'}`}>
                <Label htmlFor="language">Language</Label>
                <Select id="language" name="language" value={options.language} onChange={handleChange}>
                  {LANGUAGES.map(lang => (
                    <option key={lang.value} value={lang.value}>{lang.label}</option>
                  ))}
                </Select>
              </div>
              {options.language === 'mixed' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="language1">Mix Language 1</Label>
                    <Select id="language1" name="language1" value={options.language1} onChange={handleChange}>
                      {AVAILABLE_LANGUAGES.map(lang => (
                        <option key={lang.value} value={lang.value}>{lang.label}</option>
                      ))}
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language2">Mix Language 2</Label>
                    <Select id="language2" name="language2" value={options.language2} onChange={handleChange}>
                      {AVAILABLE_LANGUAGES.map(lang => (
                        <option key={lang.value} value={lang.value}>{lang.label}</option>
                      ))}
                    </Select>
                  </div>
                </>
              )}
              <div className="space-y-2">
                <Label htmlFor="persona">Persona / Style</Label>
                <Select id="persona" name="persona" value={options.persona} onChange={handleChange}>
                  {PERSONAS.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="structure">Song Structure</Label>
                <Select id="structure" name="structure" value={options.structure} onChange={handleChange}>
                  {STRUCTURES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="beat">Beat / Tempo</Label>
                <Select id="beat" name="beat" value={options.beat} onChange={handleChange}>
                  {BEATS.map(b => (
                    <option key={b.value} value={b.value}>{b.label}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vibe">Vibe / Mood</Label>
                <Select id="vibe" name="vibe" value={options.vibe} onChange={handleChange}>
                  {VIBES.map(v => (
                    <option key={v.value} value={v.value}>{v.label}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2 md:col-span-3">
                <Label htmlFor="rhymeScheme">Rhyme Scheme (for Rap)</Label>
                <Select
                  id="rhymeScheme"
                  name="rhymeScheme"
                  value={options.rhymeScheme}
                  onChange={handleChange}
                  disabled={isRhymeSchemeDisabled()}
                >
                  {RHYME_SCHEMES.map(rs => (
                    <option key={rs.value} value={rs.value}>{rs.label}</option>
                  ))}
                </Select>
              </div>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Generating...' : 'Generate Lyrics'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <LyricsExamples isOpen={showExamples} onClose={() => setShowExamples(false)} />
    </>
  );
};

export default LyricsForm;