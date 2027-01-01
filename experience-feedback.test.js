const assert = require('node:assert/strict');
const test = require('node:test');
const { ExperienceRepository } = require('./src/experiences');
const { recordExperienceFeedback, experienceWasEnjoyed } = require('./src/experience-feedback');

test('records optional feedback without changing completion status', () => {
  const repo = new ExperienceRepository([{ experienceId: 'exp-1', status: 'completed', title: 'Mountain lunch' }]);
  const result = recordExperienceFeedback(repo, 'exp-1', { rating: 5, note: 'Wonderful view' });
  assert.equal(result.status, 'completed');
  assert.equal(result.feedback.rating, 5);
  assert.equal(experienceWasEnjoyed(result), true);
});

test('feedback is bounded and a skipped rating is not negative enjoyment', () => {
  const repo = new ExperienceRepository([{ experienceId: 'exp-2', status: 'completed' }]);
  const result = recordExperienceFeedback(repo, 'exp-2', { rating: 9 });
  assert.equal(result.feedback.rating, 5);
  assert.equal(experienceWasEnjoyed({ status: 'skipped', feedback: null }), false);
});

test('missing Experience is safe', () => {
  const repo = new ExperienceRepository();
  assert.equal(recordExperienceFeedback(repo, 'missing', { rating: 4 }), null);
});
