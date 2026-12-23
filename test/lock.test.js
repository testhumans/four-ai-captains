import { test } from 'node:test'; import assert from 'node:assert/strict'; import { changed } from '../tools/lock.mjs';
test('nothing that decides who lives has changed since the lock', () => assert.deepEqual(changed(), []));
