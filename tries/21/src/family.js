// INVENTED PASSENGERS. Everyone else aboard is a real row of the real list. These three are not: the film needs one family to follow, and no real person should be used for that.
// They follow the same rules and take up real seats, on every ship. They are never part of any number we show.
export const FAMILY = [{ sex: 'm', age: 34, cls: '3', grp: 9001, invented: 1 }, { sex: 'f', age: 32, cls: '3', grp: 9001, invented: 1 }, { sex: 'f', age: 9, cls: '3', grp: 9001, invented: 1 }];
export const withFamily = (people) => [...people, ...FAMILY];
/** the numbers we show: the real 2,208 only, and separately what happened to the three */
export function tally(r) { const n = r.fate.length - FAMILY.length, family = [...r.fate.slice(n)]; return { saved: r.saved - family.filter(Boolean).length, family, father: !!family[0], mother: !!family[1], girl: !!family[2] }; }
