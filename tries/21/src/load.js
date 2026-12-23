// Node only: reads the private people file. `blind` removes who was really saved, so the night can never see it.
import { readFileSync } from 'node:fs';
export const people = JSON.parse(readFileSync(new URL('../data/people.json', import.meta.url)));
export const blind = people.map(({ saved, ...p }) => p);
