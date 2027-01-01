'use strict';

function dateOf(value) { return value ? String(value).slice(0, 10) : null; }
function normalText(value) { return String(value || '').toLowerCase(); }

function proposeMomentAssociations(experiences, moment) {
  const momentDate = dateOf(moment && (moment.date || moment.timestamp));
  const momentLocation = normalText(moment && (moment.locationName || moment.location));
  return (experiences || []).map(experience => {
    let score = 0;
    const reasons = [];
    if (momentDate && dateOf(experience.actualDate || experience.plannedDate) === momentDate) {
      score += 0.55; reasons.push('same day');
    }
    const location = normalText(experience.location && (experience.location.name || experience.location.label || experience.location));
    if (location && momentLocation && (location.includes(momentLocation) || momentLocation.includes(location))) {
      score += 0.45; reasons.push('matching location');
    }
    return { experienceId: experience.experienceId, confidence: score >= 0.8 ? 'high' : score >= 0.55 ? 'medium' : 'low', score, reasons };
  }).filter(item => item.confidence !== 'low').sort((a, b) => b.score - a.score);
}

function associateMoment(repository, experienceId, momentId) {
  return repository.linkMoment(experienceId, momentId);
}

function removeMomentAssociation(repository, experienceId, momentId) {
  const experience = repository.get(experienceId);
  if (!experience) return null;
  return repository.update(experienceId, { momentIds: experience.momentIds.filter(id => id !== momentId) });
}

module.exports = { proposeMomentAssociations, associateMoment, removeMomentAssociation };
