'use strict';

class ExperienceService {
  constructor(repository) { this.repository = repository; }

  createFromRecommendation(data = {}) {
    return this.repository.save({ ...data, status: data.status || 'suggested', recommendationSnapshot: data.recommendationSnapshot || { title: data.title, category: data.category, location: data.location } });
  }

  createFromItinerary(data = {}) {
    return this.repository.save({ ...data, status: data.status || 'planned' });
  }

  createFromActivity(data = {}) {
    return this.repository.save({ ...data, status: data.status || 'completed', actualDate: data.actualDate || data.date || data.start || null, activityIds: data.activityIds || (data.activityId ? [data.activityId] : []) });
  }

  createFromMoment(data = {}) {
    return this.repository.save({ ...data, status: data.status || 'completed', actualDate: data.actualDate || data.date || data.timestamp || null, momentIds: data.momentIds || (data.momentId ? [data.momentId] : []) });
  }
}

module.exports = { ExperienceService };
