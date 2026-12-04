import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials } from '../src/initials.js';

test('one word has one initial', () => {
    assert.equal(initials('ada'), 'A');
});

test('two words have two initials', () => {
    assert.equal(initials('ada lovelace'), 'AL');
});

test('an empty name has no initials', () => {
    assert.equal(initials(''), '');
    assert.equal(initials('   '), '');
});
