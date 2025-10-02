export const AVAILABLE_LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'pt-br', label: 'Portuguese (Brazil)' },
  { value: 'fr', label: 'French' },
  { value: 'ht', label: 'Haitian Creole' },
  { value: 'jm', label: 'Jamaican Patois' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'ja', label: 'Japanese' },
];

export const LANGUAGES = [
  ...AVAILABLE_LANGUAGES,
  { value: 'mixed', label: 'Mixed Language' },
];

export const PERSONAS = [
  { value: 'nas-poet', label: 'Nas (Street Poet)' },
  { value: 'kendrick-visionary', label: 'Kendrick Lamar (Conscious Visionary)' },
  { value: 'ghostface-storyteller', label: 'Ghostface Killah (Vivid Storyteller)' },
  { value: 'travis-scott-trap', label: 'Travis Scott (Melodic Trapper)' },
  { value: 'sza-rnb', label: 'SZA (Raw R&B Emotion)' },
  { value: 'mary-j-blige-soul', label: 'Mary J. Blige (Queen of Soul)' },
  { value: 'bad-bunny-reggaeton', label: 'Bad Bunny (Reggaeton Star)' },
  { value: 'booba-french', label: 'Booba (French Rap Titan)' },
];

export const STRUCTURES = [
  { value: 'Verse 1, Chorus, Verse 2, Chorus, Bridge, Chorus', label: 'Standard (Verse, Chorus, ...)' },
  { value: 'Verse 1, Pre-Chorus, Chorus, Verse 2, Pre-Chorus, Chorus', label: 'With Pre-Chorus' },
  { value: 'Chorus, Verse 1, Chorus, Verse 2, Chorus', label: 'Chorus First' },
  { value: 'Verse, Verse, Bridge, Verse', label: 'Rap (3 Verses)' },
  { value: 'hook-4', label: 'Hook Only (4 Bars)' },
  { value: 'hook-8', label: 'Hook Only (8 Bars)' },
  { value: 'hook-12', label: 'Hook Only (12 Bars)' },
];

export const RHYME_SCHEMES = [
  { value: 'complex-mixed', label: 'Complex (Mixed)' },
  { value: 'multi-syllable', label: 'Multi-syllable' },
  { value: 'internal', label: 'Internal Rhymes' },
  { value: 'internal-multisyllable', label: 'Internal & Multi-syllable' },
  { value: 'chain-rhymes', label: 'Chain Rhymes' },
  { value: 'consonance-assonance', label: 'Consonance / Assonance' },
  { value: 'slant', label: 'Slant Rhymes' },
];

export const BEATS = [
  { value: 'default', label: 'Default Flow' },
  { value: 'slow-trap', label: 'Slow Trap (80-100 BPM)' },
  { value: 'mellow-rnb', label: 'Mellow R&B (90-110 BPM)' },
  { value: 'boom-bap', label: 'Classic Boom Bap (90-95 BPM)' },
  { value: 'uptempo-grime', label: 'Uptempo Grime (140 BPM)' },
];

export const VIBES = [
  { value: 'default', label: 'Default Vibe' },
  { value: 'energetic', label: 'Energetic' },
  { value: 'chill', label: 'Chill / Relaxed' },
  { value: 'aggressive', label: 'Aggressive / Confident' },
  { value: 'romantic', label: 'Romantic / Soulful' },
  { value: 'nostalgic', label: 'Nostalgic / Reflective' },
];