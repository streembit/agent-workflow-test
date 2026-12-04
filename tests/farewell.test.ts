import assert from 'node:assert/strict';
import { test } from 'node:test';
import { farewell } from '../src/farewell.js';

test('a name is bid farewell', () => {
    assert.equal(farewell('Ada'), 'goodbye, Ada');
});

test('outer spaces are not part of the name', () => {
    assert.equal(farewell('  Ada  '), 'goodbye, Ada');
});

test('an empty name is bid farewell as world', () => {
    assert.equal(farewell(''), 'goodbye, world');
    assert.equal(farewell('   '), 'goodbye, world');
});
