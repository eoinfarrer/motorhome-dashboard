'use strict';

function recordExperienceFeedback(repository, experienceId, input = {}) {
  const experience = repository.get(experienceId);
  if (!experience) return null;
  const rating = input.rating === null || input.rating === undefined || input.rating === '' ? null : Math.max(1, Math.min(5, Number(input.rating)));
  const feedback = {
    rating: Number.isFinite(rating) ? rating : null,
    note: input.note ? String(input.note).trim() : null,
    recordedAt: input.recordedAt || new Date().toISOString()
  };
  return repository.update(experienceId, { feedback });
}

function experienceWasEnjoyed(experience) {
  return !!(experience && experience.feedback && Number(experience.feedback.rating) >= 4);
}

module.exports = { recordExperienceFeedback, experienceWasEnjoyed };
