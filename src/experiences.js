'use strict';

const STATUSES = new Set(['suggested', 'planned', 'completed', 'skipped', 'cancelled']);

function id(prefix = 'exp') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function normaliseExperience(input = {}) {
  const now = new Date().toISOString();
  const status = STATUSES.has(input.status) ? input.status : 'suggested';
  return {
    experienceId: input.experienceId || id(),
    tripId: input.tripId || null,
    dayId: input.dayId || null,
    opportunityId: input.opportunityId || null,
    recommendationSnapshot: input.recommendationSnapshot || null,
    title: String(input.title || 'Untitled experience'),
    category: input.category || 'general',
    location: input.location || null,
    plannedDate: input.plannedDate || null,
    actualDate: input.actualDate || null,
    status,
    activityIds: Array.from(new Set(Array.isArray(input.activityIds) ? input.activityIds.filter(Boolean) : [])),
    momentIds: Array.from(new Set(Array.isArray(input.momentIds) ? input.momentIds.filter(Boolean) : [])),
    feedback: input.feedback || null,
    createdAt: input.createdAt || now,
    updatedAt: now
  };
}

class ExperienceRepository {
  constructor(records = []) {
    this.records = new Map();
    records.forEach(record => this.save(record));
  }

  save(input) {
    const existing = input && input.experienceId ? this.records.get(input.experienceId) : null;
    const record = normaliseExperience(existing ? { ...existing, ...input, createdAt: existing.createdAt } : input);
    this.records.set(record.experienceId, record);
    return { ...record };
  }

  get(experienceId) {
    const record = this.records.get(experienceId);
    return record ? { ...record } : null;
  }

  list(filter = {}) {
    return Array.from(this.records.values())
      .filter(record => !filter.tripId || record.tripId === filter.tripId)
      .filter(record => !filter.status || record.status === filter.status)
      .map(record => ({ ...record }));
  }

  update(experienceId, changes) {
    if (!this.records.has(experienceId)) return null;
    return this.save({ ...changes, experienceId });
  }

  linkActivity(experienceId, activityId) {
    const record = this.get(experienceId);
    if (!record || !activityId) return null;
    return this.save({ ...record, activityIds: [...record.activityIds, activityId] });
  }

  linkMoment(experienceId, momentId) {
    const record = this.get(experienceId);
    if (!record || !momentId) return null;
    return this.save({ ...record, momentIds: [...record.momentIds, momentId] });
  }
}

module.exports = { STATUSES, normaliseExperience, ExperienceRepository };
