import test from 'node:test';
import assert from 'node:assert/strict';
import '../public/marketplace.js';

const { matches } = globalThis.TaskHarborMarketplace;

test('marketplace search matches public task summaries', () => {
  assert.equal(matches({
    title: 'Audio review',
    public_summary: 'Review short voice recordings',
    status: 'available'
  }, { status: 'all', category: 'all', minimumCents: 0, search: 'voice recordings' }), true);
});

test('marketplace search matches full task instructions and descriptions', () => {
  assert.equal(matches({
    title: 'Data task',
    description: 'Label product images by object type',
    status: 'available'
  }, { status: 'all', category: 'all', minimumCents: 0, search: 'product images' }), true);
});

test('marketplace search matches skill level and remains case-insensitive', () => {
  assert.equal(matches({
    title: 'Research task',
    skill_level: 'Intermediate',
    status: 'available'
  }, { status: 'all', category: 'all', minimumCents: 0, search: 'INTERMEDIATE' }), true);
});

test('marketplace search still respects category, status and minimum reward filters', () => {
  const task = {
    title: 'Survey task',
    category: 'survey',
    status: 'available',
    reward: 250
  };
  assert.equal(matches(task, {
    status: 'claimed', category: 'survey', minimumCents: 200, search: ''
  }), false);
  assert.equal(matches(task, {
    status: 'available', category: 'survey', minimumCents: 300, search: ''
  }), false);
});
