interface Example {
  title: string;
  settings: {
    Topic: string;
    Persona: string;
    Beat: string;
    RhymeScheme?: string;
    Language?: string;
  };
  lyrics: string;
}

export const EXAMPLES: Example[] = [
  {
    title: "Melodic Trap Inspiration",
    settings: {
      Topic: "Late night drive through the city with neon lights reflecting on the rain-slicked streets.",
      Persona: "Rapper (Melodic Trap)",
      Beat: "Slow Trap (80-100 BPM)",
    },
    lyrics: `
**Chorus**
City lights blur, paintin' streaks in the rain (yeah)
Wiper blades keepin' time with the pain (uh-huh)
Lost in the neon, swervin' my lane
Just a late night ghost in a steel-frame hurricane (it's lit!)

**Verse 1**
Asphalt rivers, flowin' under the wheels
Got the bass on low, talkin' 'bout how it feels
Skyline bleedin' purple, orange, and teal
Only thing that's real is this vibe I conceal
Yeah, windows down, let the cold air bite
Tryna find a reason in the heart of the night
Every street sign's a memory I wanna rewrite
Just me and these demons in a lonely light (straight up)
`
  },
  {
    title: "Conscious Rap Inspiration",
    settings: {
      Topic: "The struggle for social justice and a better future.",
      Persona: "Rapper (Conscious)",
      Beat: "Classic Boom Bap (90-95 BPM)",
      RhymeScheme: "Internal & Multi-syllable",
    },
    lyrics: `
**Verse 1**
I see the **concrete cracks**, they mirror the **system's facts**, it's an **uneven path** that we're walking on.
The news cycle **spins distraction**, but we need a **principled reaction**, a **visible fraction** of the people moving strong.
They're selling us a **polished story**, but we see the **tarnished glory**, a **mandated category** where you 'rightfully' belong.
My **lyrical attack** is for the ones who **carry the slack**, putting truth back on the track where it's been missing for so long.
From the forgotten blocks to the prison box, the ticking clocks are screaming for a change that we can feel.
A generation's hope is on the ropes, but we learn the scopes of power, making the appeal for something real.
`
  },
  {
    title: "Bilingual R&B Inspiration",
    settings: {
      Topic: "Remembering a lost love in a tropical paradise.",
      Persona: "Singer (R&B / Zouk)",
      Beat: "Mellow R&B (90-110 BPM)",
      Language: "Spanish & English (Mixed)",
    },
    lyrics: `
**Chorus**
Bajo la luna, you and me (Under the moon, you and me)
Your memory is all I see (ooh-yeah)
Ahora solo hay un memory tree (Now there's only a memory tree)
Where we carved our names, por ti y por mí (for you and for me)

**Verse 1**
(Ooh, yeah) Salt on the breeze, I still feel your touch
This island breeze, it misses you so much
El sonido de las olas (The sound of the waves)
Me deja a solas con mis memorias (leaves me alone with my memories)
I walk the sand where we used to dance, (falsetto) slow and deep
Promesas rotas are all I keep (Broken promises are all I keep)
This paradise is just a beautiful cage, turning a new page, but my heart is still on that stage... with you.
`
  }
];
