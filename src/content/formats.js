/** The ways to have lessons. `isMain` is the one with the dark button. */
const LENGTH = '90 կամ 120 րոպե';
const PLACE = 'Առցանց կամ առկա';

export const FORMATS = [
  {
    id: 'single',
    name: 'Անհատական դաս',
    facts: [LENGTH, 'Ծրագիր՝ հենց Ձեզ համար', PLACE, 'Միասնական, SAT և ACT'],
    isMain: true,
  },
  {
    id: 'group',
    name: 'Խմբային դաս',
    facts: [LENGTH, 'Փոքր խումբ', PLACE, 'Միասնական քննություն'],
  },
];
