import { GoogleGenAI } from "@google/genai";
import type { LyricsOptions } from '../types';
import { AVAILABLE_LANGUAGES, PERSONAS } from "../constants";

// Per instructions, API key is in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLyrics = async (options: LyricsOptions): Promise<string> => {
  const { topic, language, language1, language2, structure, rhymeScheme, persona, beat, vibe } = options;

  let languageInstruction = '';

  if (language === 'mixed') {
    const lang1Label = AVAILABLE_LANGUAGES.find(l => l.value === language1)?.label || language1;
    const lang2Label = AVAILABLE_LANGUAGES.find(l => l.value === language2)?.label || language2;

    languageInstruction = `
- Language: Blend ${lang1Label} and ${lang2Label} naturally and creatively. The lyrics must rhyme seamlessly, even when switching between languages.
- Translation: For every line containing non-English text, you MUST provide a line-by-line English translation in parentheses. For example: "La vida es un riesgo (Life is a risk)". Lines fully in English do not need translations.
- Translation Quality: This is critical. The translations must be natural, fluent, and contextually accurate. Do not translate literally. Capture the meaning, slang, and idiomatic expressions of the original language. The quality of the translation is just as important as the lyrics themselves.`;
  } else if (language === 'en') {
    languageInstruction = `- Language: Generate the lyrics in English. Do not add any translations.`;
  } else {
    const selectedLanguage = AVAILABLE_LANGUAGES.find(lang => lang.value === language);
    const languageLabel = selectedLanguage ? selectedLanguage.label : language;
    languageInstruction = `
- Language: Generate the lyrics primarily in ${languageLabel}. You can include English phrases where it makes sense for the genre.
- Translation: For every non-English line, you MUST provide a line-by-line English translation in parentheses. For example: "La vida es un riesgo (Life is a risk)".
- Translation Quality: This is critical. The translations must be natural, fluent, and contextually accurate. Do not translate literally. Capture the meaning, slang, and idiomatic expressions of the original language. The quality of the translation is just as important as the lyrics themselves.`;
  }

  let structureInstruction = '';
  if (structure.startsWith('hook-')) {
      const bars = structure.split('-')[1];
      structureInstruction = `
- Task: Generate ONLY a hook (chorus) for a song.
- Length: The hook MUST be exactly ${bars} bars (lines) long.
- Structure: Do not add any other sections like verses or bridges. Only provide the hook, labeled with **Hook**.
      `;
  } else {
      structureInstruction = `- Structure: Organize the lyrics according to the following structure: ${structure}. Use markdown bold for headers like **Verse 1**, **Chorus**, **Bridge**, etc., to label the sections.`;
  }

  let hookFocusInstruction = '';
  const isHookOnly = structure.startsWith('hook-');
  const hasHook = structure.toLowerCase().includes('hook') || structure.toLowerCase().includes('chorus');

  if (hasHook) {
    const focusLevel = isHookOnly
      ? "Your SOLE and HIGHEST priority is to create a world-class, unforgettable hook."
      : "The hook (chorus) is the most important part of the song and requires special treatment. It must be exceptionally catchy. This is your highest priority for this section.";

    hookFocusInstruction = `
- Hook/Chorus Focus: ${focusLevel} Your goal is to create an 'earworm'—a section of music that gets stuck in the listener's head. Draw inspiration from the most successful pop and hip-hop hooks in history.
- Core Principles for Hooks:
  - **Rhythm & Repetition:** This is paramount. Create a strong, infectious rhythm. Use repetition of key phrases, words, or rhythmic patterns to make it memorable.
  - **Sing-Along Quality:** The lyrics must be easy to remember and sing along to after just one or two listens. Use simple, direct, and evocative language.
  - **Memorable Phrasing:** Craft at least one unique, clever, or emotionally resonant phrase that will stand out.
  - **Concise & Punchy:** Every word counts. The hook should be tight, focused, and impactful.`;
  }

  let beatInstruction = '';
  switch(beat) {
      case 'slow-trap':
          beatInstruction = `- Beat/Tempo: The beat is a Slow Trap style (around 80-100 BPM). The flow should be laid-back, melodic, and spacious. Use triplet flows and allow for pauses and ad-libs to fill the space.`;
          break;
      case 'mellow-rnb':
          beatInstruction = `- Beat/Tempo: The beat is a Mellow R&B style (around 90-110 BPM). The vocal delivery should be smooth, soulful, and melodic. Focus on emotional delivery and flowing cadences. The rhythm should feel relaxed and groovy.`;
          break;
      case 'boom-bap':
          beatInstruction = `- Beat/Tempo: The beat is a classic Boom Bap style (around 90-95 BPM). The flow must be tight, rhythmic, and on-beat. Emphasize a strong back-and-forth cadence that locks in with a classic drum pattern.`;
          break;
      case 'uptempo-grime':
          beatInstruction = `- Beat/Tempo: The beat is a high-energy, Uptempo Grime style (around 140 BPM). The flow must be fast, aggressive, and packed with syllables. Use short, punchy bars and a confrontational delivery. The rhythm should be syncopated and complex.`;
          break;
      case 'default':
      default:
          beatInstruction = '';
          break;
  }

  let vibeInstruction = '';
  switch(vibe) {
      case 'energetic':
          vibeInstruction = `- Vibe: The overall mood must be energetic and high-intensity. Use dynamic language and a driving rhythm to create a sense of excitement and movement.`;
          break;
      case 'chill':
          vibeInstruction = `- Vibe: The overall mood must be chill and relaxed. Use smooth, laid-back language and a calm, easygoing flow. The lyrics should feel effortless and cool.`;
          break;
      case 'aggressive':
          vibeInstruction = `- Vibe: The overall mood must be aggressive and confident. Use bold, confrontational language, and a powerful, assertive delivery. This is about projecting strength and dominance.`;
          break;
      case 'romantic':
          vibeInstruction = `- Vibe: The overall mood must be romantic and soulful. Focus on themes of love, passion, and emotional connection. Use evocative, heartfelt language to create an intimate atmosphere.`;
          break;
      case 'nostalgic':
          vibeInstruction = `- Vibe: The overall mood must be nostalgic and reflective. Look back on memories, past experiences, or feelings. Use descriptive language that evokes a sense of longing or reminiscence.`;
          break;
      case 'default':
      default:
          vibeInstruction = '';
          break;
  }
  
  let personaInstruction = '';
  switch (persona) {
    case 'nas-poet':
      personaInstruction = `
- Persona Emulation: Embody Nas, the quintessential street poet.
- Lyrical Style: Craft vivid, cinematic narratives with a strong sense of place (e.g., Queensbridge). Use dense, multi-syllable and internal rhyme schemes. Your storytelling should be detailed, observational, and deeply reflective.
- Flow & Cadence: Maintain a smooth, on-beat flow that is complex but never sacrifices clarity. The rhythm should be rooted in classic 90s boom-bap.
- Reference Point: Think "Illmatic." Every line should be a brushstroke painting a larger picture.`;
      break;
    case 'kendrick-visionary':
      personaInstruction = `
- Persona Emulation: Embody Kendrick Lamar, the conscious visionary.
- Lyrical Style: Weave complex, multi-layered narratives with social commentary. Use shifting perspectives, character voices, and intricate wordplay. Your lyrics must be thought-provoking and technically advanced.
- Flow & Cadence: Employ dynamic and versatile flows. Switch your cadence, tone, and vocal inflections frequently to match the narrative and emotion of the lyrics.
- Reference Point: Think "good kid, m.A.A.d city" for storytelling and "To Pimp a Butterfly" for thematic depth.`;
      break;
    case 'ghostface-storyteller':
      personaInstruction = `
- Persona Emulation: Embody Ghostface Killah, the abstract and vivid storyteller.
- Lyrical Style: Use a stream-of-consciousness style packed with obscure slang, brand names, and non-sequiturs. Your stories should be high-energy, often frantic, and filled with cinematic, sometimes surreal, details.
- Flow & Cadence: The flow should be urgent and emotionally charged. Your voice should sound slightly off-beat and uniquely charismatic.
- Reference Point: Think "Ironman" and "Supreme Clientele." Focus on creating a unique world with your words.`;
      break;
    case 'travis-scott-trap':
      personaInstruction = `
- Persona Emulation: Embody Travis Scott, the melodic, atmospheric trapper.
- Lyrical Style: Focus on vibe and melody over complex lyricism. Use repetitive, catchy phrases, ad-libs (e.g., "it's lit!", "straight up!"), and auto-tuned melodies to create a dark, psychedelic atmosphere.
- Flow & Cadence: Use a melodic, sing-song flow that often uses enjambment (letting sentences flow across lines). The rhythm should be hypnotic and complement a trap beat.
- Reference Point: Think "ASTROWORLD." The goal is to create an immersive sonic experience.`;
      break;
    case 'sza-rnb':
      personaInstruction = `
- Persona Emulation: Embody SZA, the voice of raw, unfiltered R&B emotion.
- Lyrical Style: Write conversational, diary-like lyrics. Be brutally honest about love, insecurity, heartbreak, and self-worth. Use specific, relatable details and internal monologue. The line between singing and rapping should be blurred.
- Flow & Cadence: The flow should be unique and fluid, stretching words and phrases over the beat in unexpected ways. It's less about traditional structure and more about conveying authentic feeling.
- Vocal Texture: Incorporate suggestions for vocal delivery like "(voice cracks slightly)", "(sighs)", or "(mumbled)" to enhance the emotional rawness.
- Reference Point: Think "Ctrl" and "SOS." Prioritize emotional honesty above all.`;
      break;
    case 'mary-j-blige-soul':
       personaInstruction = `
- Persona Emulation: Embody Mary J. Blige, the Queen of Hip-Hop Soul.
- Lyrical Style: Infuse every line with raw, powerful emotion. Tell stories of pain, resilience, love, and survival. The lyrics should be direct, heartfelt, and feel like a personal testimony.
- Flow & Cadence: The delivery is a powerful, soulful singing voice. The phrasing should be gospel-influenced, with a strong sense of rhythm that sits perfectly on an R&B or hip-hop beat.
- Vocal Texture: Incorporate ad-libs, runs, and moments of high emotion. Indicate powerful vocal moments like "(belting)" or "(softly, breaking)".
- Reference Point: Think "My Life" and "What's the 411?". The music is a source of healing and strength.`;
      break;
    case 'bad-bunny-reggaeton':
      personaInstruction = `
- Persona Emulation: Embody Bad Bunny, the global reggaeton and Latin trap superstar.
- Lyrical Style: Lyrics should be primarily in Spanish, with Spanglish used naturally. Focus on themes of partying, romance, heartbreak, and social commentary. The lyrics should be catchy, modern, and culturally relevant.
- Flow & Cadence: Use a melodic, rhythmic flow that is perfect for dancing. The cadence should have the characteristic bounce of reggaeton and the melodic patterns of Latin trap.
- Reference Point: Think "YHLQMDLG" and "Un Verano Sin Ti." Capture the energy and vibe of a modern superstar.`;
      break;
    case 'booba-french':
      personaInstruction = `
- Persona Emulation: Embody Booba, the titan of French rap.
- Lyrical Style: Lyrics should be primarily in French, incorporating street slang (argot) and English phrases. The tone is confident, often egotistical, and filled with clever punchlines and metaphors. Themes often revolve around success, street life, and rivalry.
- Flow & Cadence: The flow should be dark, hard-hitting, and often melancholic. Use a deep, commanding vocal tone with a precise, rhythmic delivery.
- Reference Point: Think "Ouest Side" and "ULTRA." Project an aura of power and authenticity.`;
      break;
    default:
      personaInstruction = `- Persona: Default modern rapper. Use a versatile flow with clear delivery.`;
      break;
  }

  // Add rhyme scheme instruction for relevant personas
  const rapPersonas = ['nas-poet', 'kendrick-visionary', 'ghostface-storyteller', 'booba-french'];
  if (rapPersonas.includes(persona)) {
    let rhymeSchemeDescription = '';
    switch(rhymeScheme) {
      case 'multi-syllable':
        rhymeSchemeDescription = `**Multi-syllable Rhymes:** This is a top priority. Create complex rhymes using words with two or more syllables.`;
        break;
      case 'internal':
        rhymeSchemeDescription = `**Internal Rhymes:** This is a top priority. Place strong rhymes within the lines themselves, not just at the end.`;
        break;
      case 'internal-multisyllable':
        rhymeSchemeDescription = `**Internal & Multi-syllable Rhymes:** This is a top priority. Combine two advanced techniques: place multi-syllable rhymes *inside* the lines as well as at the end.`;
        break;
      case 'chain-rhymes':
        rhymeSchemeDescription = `**Chain Rhymes:** This is a top priority. Create a linking effect by rhyming a word at the end of one bar with a word at the beginning of the very next bar.`;
        break;
      case 'consonance-assonance':
        rhymeSchemeDescription = `**Consonance & Assonance:** This is a top priority. Focus on the *sound* of the words, not just perfect rhymes. Use assonance (repeating vowel sounds) and consonance (repeating consonant sounds).`;
        break;
      case 'slant':
        rhymeSchemeDescription = `**Slant Rhymes:** This is a top priority. Use words that have similar but not identical sounds.`;
        break;
      default:
        rhymeSchemeDescription = `**Complex (Mixed) Style:** Combine a variety of advanced techniques: multi-syllable rhymes, internal rhymes, slant rhymes, assonance, and consonance.`;
        break;
    }
     personaInstruction += `\n- Rhyme & Flow Technique: You MUST prioritize the following specific rhyme scheme as requested by the user: ${rhymeSchemeDescription}`;
  }


  const prompt = `
    You are an expert lyricist and ghostwriter. Your task is to generate lyrics based on the user's specifications, perfectly emulating the selected artist's style.
    Follow these instructions carefully:
    - Topic: "${topic}"
    ${languageInstruction}
    ${personaInstruction}
    ${structureInstruction}
    ${beatInstruction}
    ${vibeInstruction}
    ${hookFocusInstruction}
    - Lyrical Formatting: Generate clean, readable lyrics. Do NOT use markdown (like **bold** or *italics*) to highlight individual letters, words, or literary devices *within the lyric lines themselves*. The lyrics should read naturally. The only bolding allowed is for section headers (e.g., **Verse 1**, **Chorus**).
    - DO NOT include any introductory or concluding remarks outside of the lyrics themselves. Only output the lyrics with their structure labels.

    Generate the lyrics now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are an elite lyricist and ghostwriter, specializing in perfectly emulating the unique styles of iconic hip-hop and R&B artists. Your knowledge of their flows, lyrical themes, and cadences is encyclopedic. Your sole purpose is to craft authentic, high-impact lyrics based on user specifications.",
        temperature: 0.9,
      }
    });
    
    const text = response.text;

    if (!text) {
      throw new Error('No lyrics generated. The response was empty.');
    }

    return text.trim();

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to communicate with the AI service.');
  }
};

export const generateSongTitle = async (topic: string, lyrics: string): Promise<string> => {
  const prompt = `
    Based on the following song topic and lyrics, generate ONE catchy, relevant, and marketable song title.
    The title should perfectly capture the essence of the song.
    Do not add any extra text, labels, or quotation marks. Only return the song title itself.

    ---
    Topic: "${topic}"
    ---
    Lyrics:
    ${lyrics}
    ---

    Generate the song title now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a creative expert in naming songs. Your specialty is creating catchy, memorable, and marketable titles for hip-hop, R&B, and urban music.",
        temperature: 0.8,
      }
    });

    const title = response.text?.replace(/"/g, '').trim();

    if (!title) {
      throw new Error('No title generated.');
    }

    return title;
  } catch (error) {
    console.error('Error calling Gemini API for title:', error);
    throw new Error('Failed to generate a song title.');
  }
};