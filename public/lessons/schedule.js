// 课程表 · the class schedule shown at /class: pick a week. One entry
// per week; readings are lessons from the registry (the whole lesson, or the
// parts listed), so a week needs no new code — add a line here, run validate,
// deploy. The link for a week is /class?w=<week>, before and after
// class. `date` (YYYY-MM-DD, the class day) is optional: with dates, /class
// opens the next class on or after today; without, the latest week.
// Legacy grade metadata is retained for validation. The page currently shows
// the first class without a picker; group selection can be added later.
export const grades = [
  {id: 3, title: {zh: '三年级', en: 'Grade 3'}},
];

export const weeks = [
  {grade: 3, n: 1,
    title: {zh: '爬高一点，看远一点', en: 'Climb Higher, See Farther'},
    readings: [{lesson: 'climb-higher'}],
    homework: {
      zh: '在家把三件作品再读一遍，听一听配音，录一次自己的朗读。',
      en: 'Read all three works again at home, listen to the narration, and record yourself reading once.',
    }},
  {grade: 3, n: 2,
    title: {zh: '责任感与井底之蛙', en: 'Responsibility and the Frog in the Well'},
    readings: [
      {lesson: 'responsible', parts: [1]},
      {lesson: 'idioms-1', parts: [1]},
    ]},
  {grade: 3, n: 3,
    title: {zh: '分享上周的小事', en: 'Sharing Last Week’s Moments'},
    readings: [{lesson: 'weekly-journal-1'}]},
  {grade: 3, n: 4,
    title: {zh: '周记 · 第 2 期', en: 'Weekly Journal · No. 2'},
    readings: [{lesson: 'weekly-journal-2'}]},
  {grade: 3, n: 5,
    title: {zh: '周记 · 第 3 期', en: 'Weekly Journal · No. 3'},
    readings: [{lesson: 'weekly-journal-3'}]},
  {grade: 3, n: 6,
    title: {zh: 'Bella 想先学做一样', en: 'Bella Wants to Learn One Thing First'},
    readings: [{lesson: 'plato-garden-3'}]},
  {grade: 3, n: 7,
    title: {zh: '大家的新计划与夜宿山寺', en: 'Everyone’s New Plans and a Night at the Mountain Temple'},
    readings: [
      {lesson: 'plato-garden-5'},
      {lesson: 'count-the-stars', parts: [1]},
    ]},
  {grade: 3, n: 8,
    title: {zh: '这是谁的画？', en: 'Whose Picture Is This?'},
    readings: [{lesson: 'plato-garden-6'}]},
];
