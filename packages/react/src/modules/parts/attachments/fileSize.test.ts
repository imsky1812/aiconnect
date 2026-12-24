import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileSize } from './fileSize.ts';

test('a size under a kilobyte reads as at least one kilobyte, and an empty file as zero', () => {
  assert.equal(fileSize(0, 'en-US'), '0 kB');
  assert.equal(fileSize(500, 'en-US'), '1 kB');
  assert.equal(fileSize(1536, 'en-US'), '2 kB');
});

test('a size reads in kilobytes up to a megabyte, then in megabytes rather than as 1,024 kB', () => {
  assert.equal(fileSize(1023 * 1024, 'en-US'), '1,023 kB');
  // These round to 1,024 kB, which is one megabyte: the size reads "1 MB", never "1,024 kB".
  assert.equal(fileSize(1024 * 1024 - 1, 'en-US'), '1 MB');
  assert.equal(fileSize(1024 * 1024, 'en-US'), '1 MB');
});

test('a larger size reads in megabytes, to one decimal place', () => {
  assert.equal(fileSize(1.5 * 1024 * 1024, 'en-US'), '1.5 MB');
  assert.equal(fileSize(10 * 1024 * 1024, 'en-US'), '10 MB');
});
