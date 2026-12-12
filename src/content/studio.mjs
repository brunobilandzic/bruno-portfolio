export const studioPreviewSizes = {
  compact: { width: 480, height: 300 },
  desktop: { width: 960, height: 600 },
  mobile: { width: 780, height: 1688 },
};

export const studio = {
  name: 'Pogon Studio',
  url: 'https://pogonstudio.hr/',
  cover: '/studio/pogon-studio-cover.webp',
  projects: [
    {
      title: { hr: 'Vučna služba Deva', en: 'Deva Towing Service' },
      url: 'https://vucnasluzbadeva.hr/',
      image: '/studio/vucna-sluzba.webp',
      cover: '/studio/vucna-sluzba-cover.webp',
      mobileCover: '/studio/vucna-sluzba-mobile.webp',
      imageAlt: {
        hr: 'Naslovnica s fotografijom vozila za vuču i gumbom za poziv u pomoć.',
        en: 'Homepage with a photo of the tow truck and a button to call for assistance.',
      },
    },
    {
      title: { hr: 'Instrukcije iz fizike', en: 'Physics Tutoring' },
      alternateName: 'Jana Fizika',
      url: 'https://instrukcije-iz-fizike.vercel.app/',
      image: '/studio/jana-fizika.webp',
      cover: '/studio/jana-fizika-cover.webp',
      mobileCover: '/studio/jana-fizika-mobile.webp',
      imageAlt: {
        hr: 'Naslovnica za osnovnu i srednju školu s interaktivnim prikazom gravitacijske sile.',
        en: 'Homepage for primary and secondary school tutoring with an interactive gravity calculator.',
      },
    },
  ],
};
