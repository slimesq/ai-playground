'use strict';

const assert = require('node:assert/strict');
const { withVideoOnly } = require('./video-only-fixture');

// Exercise older multi-session records using their own archived task definitions.
// Never mutate the live plan or put these tasks back in the deployed calendar.
function withPractice(data) {
  const plan = withVideoOnly(data);
  const isModule = task => task.id.startsWith('edoyun-module-v1-');
  if (plan.weeks.some(week => week.tasks.some(isModule))) return plan;
  const modules = plan.legacyReferenceTasks.filter(isModule);
  assert.equal(modules.length, 36);
  plan.legacyReferenceTasks = plan.legacyReferenceTasks.filter(task => !isModule(task));
  plan.planRevision = 'ls-coursestudio-v3';
  delete plan.planRhythm.edoyunVideoOnly;
  plan.planRhythm.afterCourseWeekdays = { interviewDays: [], projectDays: [1, 2, 3, 4, 5], minutes: 40 };
  plan.planPhases.find(phase => phase.id === 'courses').label = '课程与模块实践';
  for (const week of plan.weeks.filter(w => w.phaseId === 'courses')) {
    week.tasks.push(...modules.filter(task => task.week === week.week));
    week.tasks.sort((a, b) => a.date.localeCompare(b.date));
    const sessions = modules.flatMap(task => task.workSessions || [])
      .filter(session => week.start <= session.date && session.date <= week.end);
    week.scheduledMinutes += sessions.reduce((sum, session) => sum + session.minutes, 0);
  }
  const tasks = plan.weeks.flatMap(week => week.tasks);
  let previous;
  for (const project of plan.planRhythm.edoyunProjectOrder) {
    const videos = tasks.filter(task => task.projectId === project && task.activity === 'video');
    const practice = modules.filter(task => task.projectId === project && !task.optional);
    if (previous) videos[0].prerequisiteTaskIds = [previous.id];
    previous = practice.at(-1);
    const milestone = plan.milestones.find(goal => goal.id === project);
    milestone.taskIds = [...videos, ...practice].map(task => task.id);
    milestone.date = previous.endDate;
  }
  plan.planRhythm.learningCompletionDate = previous.endDate;
  plan.planRhythm.courseWrapUpDate = previous.endDate;
  const lastVideo = tasks.filter(task => task.track === 'ydy' && task.activity === 'video').at(-1);
  for (const task of tasks.filter(task => task.track === 'review' && task.prerequisiteTaskIds)) {
    task.prerequisiteTaskIds = task.prerequisiteTaskIds.map(id => id === lastVideo.id ? previous.id : id);
  }
  return plan;
}

function withPlanHtml(html, build) {
  const data = html.match(/const DATA\s*=\s*(\{[\s\S]*?\})\s*;\s*<\/script>/)[1];
  const fixture = JSON.stringify(build(JSON.parse(data))).replaceAll('</', '<\\/');
  return html.replace(data, () => fixture);
}

module.exports = { withPractice, withPlanHtml };
