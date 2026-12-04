import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials } from '../src/initials.js';

test('the initials of a name are upper case', () => {
    assert.equal(initials('ada lovelace'), 'AL');
});

test('a single word gives one letter', () => {
    assert.equal(initials('ada'), 'A');
});

test('outer and repeated inner spaces are ignored', () => {
    assert.equal(initials('  ada   lovelace  '), 'AL');
});

test('an empty name gives an empty string', () => {
    assert.equal(initials(''), '');
    assert.equal(initials('   '), '');
});
