import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials } from '../src/initials.js';

test('the first letters of the words are upper case', () => {
    assert.equal(initials('ada lovelace'), 'AL');
});

test('outer and repeated inner spaces are ignored', () => {
    assert.equal(initials('  ada   lovelace  '), 'AL');
});

test('an empty name gives an empty string', () => {
    assert.equal(initials(''), '');
    assert.equal(initials('   '), '');
});
