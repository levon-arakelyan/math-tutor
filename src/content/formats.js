/** The ways to have lessons. `isMain` is the one with the dark button. */
const PLACE = 'Առցանց կամ առկա';

export const FORMATS = [
  {
    id: 'single',
    name: 'Անհատական դաս',
    facts: ['60, 90 կամ 120 րոպե', 'Անհատական ծրագիր', PLACE, 'Միասնական, SAT և ACT'],
    isMain: true,
  },
  {
    id: 'group',
    name: 'Խմբային դաս',
    facts: ['90 կամ 120 րոպե', '2-4 հոգանոց խումբ', PLACE, 'Միասնական քննություն'],
  },
];
