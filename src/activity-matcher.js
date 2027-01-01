'use strict';

function day(value) {
  return value ? String(value).slice(0, 10) : null;
}

function text(value) {
  return String(value || '').toLowerCase();
}

function scoreMatch(experience, activity) {
  const reasons = [];
  let score = 0;
  if (day(experience.plannedDate) && day(activity.date || activity.start || activity.tripDate) === day(experience.plannedDate)) {
    score += 0.45; reasons.push('same day');
  }
  const experienceLocation = text(experience.location && (experience.location.name || experience.location.label || experience.location));
  const activityLocation = text(activity.location && (activity.location.name || activity.location.label || activity.location));
  if (experienceLocation && activityLocation && (experienceLocation.includes(activityLocation) || activityLocation.includes(experienceLocation))) {
    score += 0.35; reasons.push('matching location');
  }
  const category = text(experience.category);
  const activityType = text(activity.type || activity.activityType || activity.name);
  if (category && activityType && ((category === 'cycling' && /cycl|bike|ride/.test(activityType)) || (category === 'ski' && /ski|snowboard/.test(activityType)) || (category === 'walking' && /walk|hike|run/.test(activityType)))) {
    score += 0.2; reasons.push('matching activity type');
  }
  return { score, reasons };
}

function proposeActivityMatches(experiences, activity) {
  return (experiences || []).map(experience => {
    const result = scoreMatch(experience, activity || {});
    const confidence = result.score >= 0.8 ? 'high' : result.score >= 0.45 ? 'medium' : 'low';
    return { experienceId: experience.experienceId, confidence, score: result.score, reasons: result.reasons };
  }).filter(match => match.confidence !== 'low').sort((a, b) => b.score - a.score);
}

function acceptActivityMatch(repository, experienceId, activityId) {
  const linked = repository.linkActivity(experienceId, activityId);
  if (!linked) return null;
  return repository.update(experienceId, { status: 'completed', actualDate: new Date().toISOString() });
}

module.exports = { proposeActivityMatches, acceptActivityMatch };
