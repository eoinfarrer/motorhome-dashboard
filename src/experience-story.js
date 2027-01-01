'use strict';

function buildExperienceStory(experience, context = {}) {
  if (!experience) return '';
  const title = experience.title || 'This experience';
  const recommendation = experience.recommendationSnapshot;
  const hasActivity = Array.isArray(experience.activityIds) && experience.activityIds.length > 0;
  const hasMoment = Array.isArray(experience.momentIds) && experience.momentIds.length > 0;
  const condition = context.condition ? ` Conditions were ${context.condition}.` : '';
  let sentence;
  if (recommendation && hasActivity) sentence = `Audrey suggested ${title}, and a recorded activity was subsequently associated with it.`;
  else if (hasActivity) sentence = `A recorded activity took place for ${title}.`;
  else if (recommendation) sentence = `Audrey suggested ${title}, but no completed activity has been associated yet.`;
  else sentence = `${title} was recorded as part of the trip.`;
  return sentence + condition + (hasMoment ? ' Moments were captured alongside it.' : '');
}

module.exports = { buildExperienceStory };
