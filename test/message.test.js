import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check, TOPICS, write } from '../src/message.js';

const good = { name: 'Ann Phiri', email: 'ann@example.com', role: 'student', topics: ['Skills workshops'] };

test('a full form has no errors', () => assert.deepEqual(check(good), {}));
test('an empty form names each problem', () => {
  assert.deepEqual(Object.keys(check({ name: ' ', email: '', role: '', topics: [] })), ['name', 'email', 'role']);
});
test('emails need a name, an @ and a domain', () => {
  for (const email of ['ann', 'ann@', 'ann@example', 'a nn@example.com', '@example.com']) assert.ok(check({ ...good, email }).email, email);
  for (const email of ['ann@example.com', ' a.b+c@mail.co.zm ']) assert.equal(check({ ...good, email }).email, undefined, email);
});
test('topics from another role do not count', () => {
  assert.ok(check({ ...good, topics: [TOPICS.lawyer[0]] }).topics);
  assert.ok(!write({ ...good, topics: [TOPICS.lawyer[0], 'Skills workshops'] }).includes(TOPICS.lawyer[0]));
});
test('the message says who, what and how to reply', () => {
  const text = write(good);
  for (const part of ['Ann Phiri', 'a law student', '- Skills workshops', 'ann@example.com']) assert.ok(text.includes(part));
});
