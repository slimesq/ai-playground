'use strict';

const assert = require('node:assert/strict');

const dateAt = (date, days) => new Date(Date.parse(date) + days * 86400000).toISOString().slice(0, 10);

// Recreate the v4 calendar for tests of the old Saturday-only player and the
// earlier practice editor. Reuse the real IDs, video ranges and archived tasks.
function withVideoOnly(data) {
  const plan = structuredClone(data);
  if (!plan.planRhythm.studioV1) return plan;
  const { planRhythm, careerWorkflow, planPhases: [courses, career] } = plan;
  const tasks = plan.weeks.flatMap(week => week.tasks);
  const lessons = tasks.filter(task => task.track === 'ls');
  // The v3 and v4 calendars used the same 12 Studio cuts as v5. A
  // restored card must not also count as a source of its own history.
  const studio = plan.legacyVideoTasks.filter(task => task.id.startsWith('ydy2h-v1-'));
  assert.equal(studio.length, 12);
  plan.legacyVideoTasks = plan.legacyVideoTasks.filter(task => !studio.includes(task));
  plan.legacyReferenceTasks = plan.legacyReferenceTasks.filter(task => !task.studioUnits);
  for (const video of studio) delete video.generation;
  for (const week of plan.weeks) delete week.studioBuffers;
  const videos = tasks.filter(task => task.track === 'ydy' && task.activity === 'video'
    && task.projectId !== 'studio-course').concat(studio);
  assert.equal(lessons.length, 107);
  assert.equal(videos.length, 27);

  plan.planRevision = 'ls-coursestudio-video-v4';
  for (const key of ['studioV1', 'scheduleFrom', 'studioStartDate', 'studioV1StartDate', 'projectEndDate',
    'studioV1ResumeDate', 'studioSourceEndDate', 'studioBufferMinutes', 'weekdayStudioMinutes', 'studioWeeklyHours', 'zeroVoiceMaxMinutes']) delete planRhythm[key];
  Object.assign(planRhythm, {
    edoyunVideoOnly: true, weekdaySource: 'phased', weekdayVideoMinutes: 40, weekdayPracticeMinutes: 0, saturdayMinutes: 300,
    saturdayPracticeMinutes: 0, saturdayProjectMinutes: 0, availableWeeklyHours: [10, 12],
    saturdayVideoMinutes: 300, saturdayCloudVideoMinutes: 240, saturdayStudioVideoMinutes: 120,
    afterCourseWeekdays: { interviewDays: [], projectDays: [], minutes: 40 },
    zeroVoiceCompletionDate: '2027-04-08', weekdayTransitionDate: '2027-04-09',
    courseWrapUpDate: '2027-05-08', lessonCompletionDate: '2027-05-08',
    edoyunVideoCompletionDate: '2027-05-08', learningCompletionDate: '2027-05-08',
    learningEndDate: '2027-05-23', careerPreparationStartDate: '2027-05-24'
  });

  const shift = 34 - career.startWeek;
  Object.assign(courses, { label: '课程学习', endWeek: 33, end: '2027-05-23' });
  Object.assign(career, { startWeek: 34, endWeek: 36, start: '2027-05-24', end: '2027-06-13' });
  Object.assign(careerWorkflow, { preparationStartDate: career.start, preparationCompletionDate: '2027-06-10' });
  const careerWeeks = plan.weeks.filter(week => week.phaseId === 'career');
  plan.weeks = plan.weeks.slice(0, 36);
  for (const lesson of lessons.filter(task => task.studyDay)) {
    const index = lesson.studyDay - 1;
    lesson.week = 11 + Math.floor(index / 5);
    lesson.day = '周' + '一二三四五'[index % 5];
    lesson.date = dateAt(plan.weeks[lesson.week - 1].start, index % 5);
  }
  for (const [index, video] of videos.entries()) {
    // Six Yibo Saturdays, nine Cloud Saturdays and twelve Studio Saturdays.
    video.week = index < 6 ? index + 1 : index < 15 ? index + 3 : index + 5;
    video.date = dateAt(plan.weeks[video.week - 1].start, 5);
    video.day = '周六';
    video.trackName = '易道云视频';
    video.prerequisiteTaskIds = index ? [videos[index - 1].id] : [];
  }
  for (const task of tasks.filter(task => task.track === 'review')) {
    task.week += shift;
    for (const key of ['date', 'startDate', 'endDate']) if (task[key]) task[key] = dateAt(task[key], shift * 7);
    for (const session of task.workSessions) session.date = dateAt(session.date, shift * 7);
    if (task.id === careerWorkflow.projectPreparationTaskIds[0] || careerWorkflow.skillPreparationTaskIds.includes(task.id)) {
      task.prerequisiteTaskIds = [videos.at(-1).id, ...lessons.map(lesson => lesson.id)];
    }
  }
  for (const week of plan.weeks.slice(8)) {
    if (week.week >= 34) {
      const { week: number, start, end, range } = week;
      Object.assign(week, careerWeeks[number - 34], { week: number, start, end, range });
      continue;
    }
    const ls = lessons.filter(task => task.week === week.week);
    const video = videos.find(task => task.week === week.week);
    week.tasks = video ? [...ls, video] : ls;
    week.scheduledMinutes = week.tasks.reduce((sum, task) => sum + task.durationMinutes, 0);
    week.topics = [];
    if (ls.length) week.topics.push({ track: 'ls', label: '零声', title: ls[0].title });
    week.projectTopic = video?.title.replace(/ · 课程观看$/, '') || '';
    if (video) week.topics.push({ track: 'ydy', label: '易道云', title: week.projectTopic });
    week.topic = week.theme = week.topics.map(topic => topic.title).join('；') || '自主安排';
  }
  for (const goal of plan.milestones.filter(goal => goal.kind === 'project' || goal.id === 'courses')) {
    const members = goal.id === 'courses' ? lessons : videos.filter(video => video.projectId === goal.id);
    delete goal.confirmedAt;
    goal.taskIds = members.map(task => task.id);
    goal.date = members.at(-1).date;
  }
  return plan;
}

module.exports = { withVideoOnly };
