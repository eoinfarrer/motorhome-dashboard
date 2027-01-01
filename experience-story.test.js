const assert = require('node:assert/strict');
const test = require('node:test');
const { buildExperienceStory } = require('./src/experience-story');

test('only describes a recommendation as followed when an activity is associated', () => {
  const story = buildExperienceStory({ title: 'Skiing Alta Badia', recommendationSnapshot: { title: 'Skiing Alta Badia' }, activityIds: ['garmin-1'], momentIds: ['moment-1'] }, { condition: 'clear with light winds' });
  assert.match(story, /suggested Skiing Alta Badia/);
  assert.match(story, /recorded activity was subsequently associated/);
  assert.match(story, /Moments were captured/);
});

test('does not invent completion or enjoyment for an unconfirmed suggestion', () => {
  const story = buildExperienceStory({ title: 'Lake Annecy Circuit', recommendationSnapshot: { title: 'Lake Annecy Circuit' }, activityIds: [] });
  assert.match(story, /no completed activity has been associated/);
  assert.doesNotMatch(story, /enjoyed|followed/);
});

test('supports spontaneous experiences without a recommendation', () => {
  assert.equal(buildExperienceStory({ title: 'Mountain lunch', activityIds: [], momentIds: ['moment-2'] }), 'Mountain lunch was recorded as part of the trip. Moments were captured alongside it.');
});
