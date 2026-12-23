// Free ideas ("other" on the form). A fixed table: same words in, same answer out, for every captain. None of them changes who lives.
// kind: SOURCE = we know how it went on the real night, FORM = the form already does it, GUESS = nobody can prove it.
const seen = (T) => T <= 5;                                                                                          // the iceberg was out of sight by 11:46
export const IDEAS = [
  { id: 'alongside', kind: 'GUESS', find: /\b(back|return|come|row|stay)\w*\b[^.;]{0,30}\b(ship'?s? side|alongside|ladders?|ropes?)\b/i, answer: 'No boat comes back to the side. Their crews fear being pulled down.' },
  { id: 'rafts', kind: 'GUESS', find: /\b(deck ?chairs?|chairs|barrels?|anything that floats|float(ing|able) (wood|objects?|things?|material|furniture)|(build|tie|lash)\w*\b[^.;]{0,40}\brafts?)\b/i, answer: 'Crew are tying chairs and doors together. Nobody knows if they will hold anyone.' },
  { id: 'band', kind: 'SOURCE', find: /\b(band|orchestra|musicians?|music)\b/i, answer: 'The band is playing on deck.' },
  { id: 'gates', kind: 'FORM', find: /\b(gates?|barriers?|(un)?lock(ed|ing)?|stairways?|stairs open)\b/i, answer: ({ orders: o }) => (o.to.third === 'no' ? 'The gates to third class stay shut until you send for them.' : o.to.third === 'wc' ? 'The gates are open for women and children. The men are held back until you wake everybody.' : 'The gates are open. The way up is still long.') },
  { id: 'lamp', kind: 'SOURCE', find: /\b(morse|signal lamp|lamp|flash(es|ing)? (the )?light)\b/i, answer: ({ T }) => (T < 61 ? 'There is nobody in sight to signal to.' : 'The lamp is flashing at the light. No answer.') },
  { id: 'doors', kind: 'SOURCE', find: /\b(gangway|lower (deck )?(doors?|decks?)|side doors?|shell doors?)\b/i, answer: 'The doors low in the side were not opened in time. That cannot be done tonight.' },
  { id: 'iceberg', kind: 'GUESS', find: /\b(ice ?berg|onto the ice|on the ice)\b/i, answer: ({ T }) => (seen(T) ? 'A boat needs 25 minutes and the iceberg is already drifting out of sight.' : 'Nobody can see the iceberg any more.') },
  { id: 'steam', kind: 'GUESS', find: /\b(steam|sail|engines?)\b[^.;]{0,40}\b(towards?|to|for) (the |that )?(distant |other |rescue )?(light|ship|vessel)\b(?!'s)/i, answer: 'The engineers say she would only flood faster. The engines stay stopped.' },
  { id: 'pumps', kind: 'SOURCE', find: /\b(pumps? .{0,30}(water|out|full|all)|patch|plug|seal|ballast|counter-?flood|collision mat)\b/i, answer: ({ orders: o }) => (o.engineers === 'all_leave' ? 'Nobody is left to run the pumps, and the holes cannot be reached.' : 'The pumps are running. They only slow it a little, and the holes cannot be reached.') },
];
/** all ideas found in the captain's words, with their fixed answers */
export function ideas(text, ctx) { return IDEAS.filter((x) => x.find.test(text ?? '')).map((x) => ({ id: x.id, kind: x.kind, answer: typeof x.answer === 'function' ? x.answer(ctx) : x.answer })); }
