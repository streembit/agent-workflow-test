import assert from 'node:assert/strict';
import { test } from 'node:test';
import { whisper } from '../src/whisper.js';

test('a name is lower-cased', () => {
    assert.equal(whisper('Ada'), 'hello, ada');
});

test('outer spaces are not part of the name', () => {
    assert.equal(whisper('  Ada  '), 'hello, ada');
});

test('an empty name is whispered as world', () => {
    assert.equal(whisper(''), 'hello, world');
    assert.equal(whisper('   '), 'hello, world');
});
