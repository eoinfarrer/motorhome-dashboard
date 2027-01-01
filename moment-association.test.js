const assert = require('node:assert/strict');
const test = require('node:test');
const { ExperienceRepository } = require('./src/experiences');
const { proposeMomentAssociations, associateMoment, removeMomentAssociation } = require('./src/moment-association');

test('suggests a Moment association by date and location', () => {
  const matches = proposeMomentAssociations([{ experienceId: 'exp-1', actualDate: '2027-01-12', location: 'Alta Badia' }], { timestamp: '2027-01-12T13:00:00Z', locationName: 'Alta Badia' });
  assert.equal(matches[0].confidence, 'high');
  assert.deepEqual(matches[0].reasons, ['same day', 'matching location']);
});

test('association is optional and removable', () => {
  const repo = new ExperienceRepository([{ experienceId: 'exp-2', title: 'Ski day' }]);
  associateMoment(repo, 'exp-2', 'moment-2');
  assert.deepEqual(repo.get('exp-2').momentIds, ['moment-2']);
  removeMomentAssociation(repo, 'exp-2', 'moment-2');
  assert.deepEqual(repo.get('exp-2').momentIds, []);
});

test('unassociated Moments remain independent when there is no match', () => {
  const matches = proposeMomentAssociations([{ experienceId: 'exp-3', actualDate: '2027-01-12', location: 'Alta Badia' }], { timestamp: '2027-01-20T13:00:00Z', locationName: 'Edinburgh' });
  assert.deepEqual(matches, []);
});
