// Lesson registry, in dropdown order. Each lesson loads only when chosen.
// Every lesson belongs to one category (the 分类 menu above the lesson menu);
// a category appears in that menu once a lesson belongs to it.
export const categories = [
  {id: 'idiom', title: {zh: '成语', en: 'Idioms'}},
  {id: 'poem', title: {zh: '诗词', en: 'Poems'}},
  {id: 'story', title: {zh: '小说', en: 'Stories'}},
  {id: 'original', title: {zh: '自创', en: 'Original Writing'}},
  {id: 'journal', title: {zh: '周记', en: 'Weekly Journals'}},
  {id: 'garden', title: {zh: '柏拉图学园', en: "Plato's Garden"}},
  {id: 'scripture', title: {zh: '圣经', en: 'Bible'}},
];

export const lessons = [
  {id: 'love', category: 'scripture', title: {zh: '爱的篇章', en: 'The Love Chapter'}, load: () => import('./love/index.js')},
  {id: 'seed', category: 'scripture', title: {zh: '种子与好土', en: 'Seed and Good Soil'}, load: () => import('./seed/index.js')},
  {id: 'happy-prince', category: 'story', title: {zh: '快乐王子', en: 'The Happy Prince'}, load: () => import('./happy-prince/index.js')},
  {id: 'lilliput', category: 'story', title: {zh: '格列佛游记 · 小人国', en: 'Gulliver in Lilliput'}, load: () => import('./lilliput/index.js')},
  {id: 'gentlemen', category: 'story', title: {zh: '镜花缘 · 君子国和小人国', en: 'The Land of Gentlemen'}, load: () => import('./gentlemen/index.js')},
  {id: 'idioms-1', category: 'idiom', title: {zh: '成语 · 第一辑', en: 'Idioms · Set 1'}, load: () => import('./idioms-1/index.js')},
  {id: 'idioms-2', category: 'idiom', title: {zh: '成语 · 第二辑', en: 'Idioms · Set 2'}, load: () => import('./idioms-2/index.js')},
  {id: 'climb-higher', category: 'poem', title: {zh: '爬高一点，看远一点', en: 'Climb Higher, See Farther'}, load: () => import('./climb-higher/index.js')},
  {id: 'little-boats', category: 'poem', title: {zh: '小船去远方', en: 'Little Boats, Far Away'}, load: () => import('./little-boats/index.js')},
  {id: 'can-beauty-last', category: 'poem', title: {zh: '美好能否留存？', en: 'Can Beauty Last?'}, load: () => import('./can-beauty-last/index.js')},
  {id: 'seen-the-wind', category: 'poem', title: {zh: '谁看见过风？', en: 'Has Anyone Seen the Wind?'}, load: () => import('./seen-the-wind/index.js')},
  {id: 'count-the-stars', category: 'poem', title: {zh: '星星数得完吗？', en: 'Can You Count the Stars?'}, load: () => import('./count-the-stars/index.js')},
  {id: 'shuidiaogetou', category: 'poem', title: {zh: '水调歌头·明月几时有', en: 'Prelude to Water Melody · When Did the Bright Moon Appear?'}, load: () => import('./shuidiaogetou/index.js')},
  {id: 'responsible', category: 'original', title: {zh: '你是一个有责任感的人', en: 'You Are a Responsible Person'}, load: () => import('./responsible/index.js')},
  {id: 'autumn', category: 'original', title: {zh: '秋天', en: 'Autumn'}, load: () => import('./autumn/index.js')},
  {id: 'weekly-journal-1', category: 'journal', title: {zh: '周记 · 第 1 期', en: 'Weekly Journal · No. 1'}, load: () => import('./weekly-journal-1/index.js')},
  {id: 'weekly-journal-2', category: 'journal', title: {zh: '周记 · 第 2 期', en: 'Weekly Journal · No. 2'}, load: () => import('./weekly-journal-2/index.js')},
  {id: 'weekly-journal-3', category: 'journal', title: {zh: '周记 · 第 3 期', en: 'Weekly Journal · No. 3'}, load: () => import('./weekly-journal-3/index.js')},
  {id: 'plato-garden-1', category: 'garden', title: {zh: '柏拉图学园 · 第 1 周', en: "Plato's Garden · Week 1"}, load: () => import('./plato-garden-1/index.js')},
  {id: 'plato-garden-2', category: 'garden', title: {zh: '柏拉图学园 · 第 2 周', en: "Plato's Garden · Week 2"}, load: () => import('./plato-garden-2/index.js')},
  {id: 'plato-garden-3', category: 'garden', title: {zh: '柏拉图学园 · 第 3 周', en: "Plato's Garden · Week 3"}, load: () => import('./plato-garden-3/index.js')},
  {id: 'plato-garden-4', category: 'garden', title: {zh: '柏拉图学园 · 第 4 周', en: "Plato's Garden · Week 4"}, load: () => import('./plato-garden-4/index.js')},
  {id: 'plato-garden-5', category: 'garden', title: {zh: '柏拉图学园 · 第 5 周', en: "Plato's Garden · Week 5"}, load: () => import('./plato-garden-5/index.js')},
  {id: 'plato-garden-6', category: 'garden', title: {zh: '柏拉图学园 · 第 6 周', en: "Plato's Garden · Week 6"}, load: () => import('./plato-garden-6/index.js')},
];
