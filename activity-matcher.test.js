const assert = require('node:assert/strict');
const test = require('node:test');
const { ExperienceRepository } = require('./src/experiences');
const { proposeActivityMatches, acceptActivityMatch } = require('./src/activity-matcher');

test('proposes a high-confidence match without changing the experience', () => {
  const experience = { experienceId: 'exp-1', plannedDate: '2027-01-12', location: 'Annecy', category: 'cycling', title: 'Lake Annecy Circuit' };
  const matches = proposeActivityMatches([experience], { date: '2027-01-12', location: 'Annecy', type: 'Road Cycling' });
  assert.equal(matches[0].confidence, 'high');
  assert.equal(experience.status, undefined);
});

test('does not propose a low-confidence nearby activity', () => {
  const matches = proposeActivityMatches([{ experienceId: 'exp-2', plannedDate: '2027-01-12', location: 'Annecy', category: 'cycling' }], { date: '2027-01-20', location: 'Edinburgh', type: 'Walking' });
  assert.deepEqual(matches, []);
});

test('accepting a match explicitly completes and links the experience', () => {
  const repo = new ExperienceRepository([{ experienceId: 'exp-3', title: 'Skiing Alta Badia', status: 'planned' }]);
  const result = acceptActivityMatch(repo, 'exp-3', 'garmin-3');
  assert.equal(result.status, 'completed');
  assert.deepEqual(result.activityIds, ['garmin-3']);
});
