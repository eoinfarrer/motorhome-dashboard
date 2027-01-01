const assert = require('node:assert/strict');
const test = require('node:test');
const { ExperienceRepository, normaliseExperience } = require('./src/experiences');

test('normalises an independent experience without changing source records', () => {
  const experience = normaliseExperience({ tripId: 'trip-1', title: 'Skiing Alta Badia', category: 'ski' });
  assert.equal(experience.status, 'suggested');
  assert.deepEqual(experience.activityIds, []);
  assert.deepEqual(experience.momentIds, []);
});

test('repository supports planned experiences and additive links', () => {
  const repo = new ExperienceRepository();
  const saved = repo.save({ experienceId: 'exp-1', tripId: 'trip-1', title: 'Lake Annecy Circuit', status: 'planned' });
  repo.linkActivity(saved.experienceId, 'garmin-42');
  repo.linkMoment(saved.experienceId, 'moment-7');
  const result = repo.get('exp-1');
  assert.deepEqual(result.activityIds, ['garmin-42']);
  assert.deepEqual(result.momentIds, ['moment-7']);
  assert.equal(repo.list({ tripId: 'trip-1' }).length, 1);
});

test('links are idempotent and status remains explicit', () => {
  const repo = new ExperienceRepository([{ experienceId: 'exp-2', title: 'Mountain lunch', status: 'completed' }]);
  repo.linkMoment('exp-2', 'moment-1');
  repo.linkMoment('exp-2', 'moment-1');
  assert.deepEqual(repo.get('exp-2').momentIds, ['moment-1']);
  assert.equal(repo.get('exp-2').status, 'completed');
});
