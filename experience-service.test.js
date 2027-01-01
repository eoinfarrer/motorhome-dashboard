const assert = require('node:assert/strict');
const test = require('node:test');
const { ExperienceRepository } = require('./src/experiences');
const { ExperienceService } = require('./src/experience-service');

test('creates experiences from each supported source without mutating it', () => {
  const repo = new ExperienceRepository();
  const service = new ExperienceService(repo);
  const recommendation = { title: 'Ski Alta Badia', category: 'ski', location: 'Alta Badia' };
  const planned = service.createFromRecommendation(recommendation);
  const activity = service.createFromActivity({ title: 'Road cycling', activityId: 'garmin-1', date: '2027-01-12' });
  const moment = service.createFromMoment({ title: 'Mountain lunch', momentId: 'moment-1', timestamp: '2027-01-12T13:00:00Z' });
  assert.equal(recommendation.status, undefined);
  assert.equal(planned.status, 'suggested');
  assert.equal(activity.status, 'completed');
  assert.deepEqual(moment.momentIds, ['moment-1']);
});

test('itinerary source defaults to planned', () => {
  const service = new ExperienceService(new ExperienceRepository());
  const experience = service.createFromItinerary({ title: 'Drive to Val Gardena', plannedDate: '2027-01-13' });
  assert.equal(experience.status, 'planned');
});
