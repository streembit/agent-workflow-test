import assert from 'node:assert/strict';
import { test } from 'node:test';

// Put here for a few minutes on purpose: a run must stop when the base branch fails its own checks.
test('the base branch fails its checks, on purpose', () => {
    assert.equal(1, 2);
});
