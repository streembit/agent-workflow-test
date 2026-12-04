import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shout } from '../src/shout.js';

test('a name is shouted', () => {
    assert.equal(shout('Ada'), 'HELLO, ADA');
});

test('outer spaces are not part of the name', () => {
    assert.equal(shout('  Ada  '), 'HELLO, ADA');
});

test('inner spaces are kept', () => {
    assert.equal(shout(' ada  lovelace '), 'HELLO, ADA  LOVELACE');
});

test('an empty name is shouted as world', () => {
    assert.equal(shout(''), 'HELLO, WORLD');
    assert.equal(shout('   '), 'HELLO, WORLD');
});
