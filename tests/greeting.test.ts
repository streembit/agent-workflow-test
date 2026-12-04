import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting } from '../src/greeting.js';

test('a name is greeted', () => {
    assert.equal(greeting('Ada'), 'hello, Ada');
});

test('outer spaces are not part of the name', () => {
    assert.equal(greeting('  Ada  '), 'hello, Ada');
});

test('an empty name is greeted as world', () => {
    assert.equal(greeting(''), 'hello, world');
    assert.equal(greeting('   '), 'hello, world');
});
