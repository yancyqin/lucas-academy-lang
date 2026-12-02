import {units} from './text.js';
import {words, connectors, extra} from './words.js';

const dict = {};
const aliases = {};
for (const [list, small] of [[words, false], [connectors, true], [extra, false]]) {
  for (const [word, pinyin, meaning, meaningZh, concept, english] of list) {
    dict[word] = {pinyin, meaning, meaningZh, concept, small};
    for (const alias of english) aliases[alias] = word;
  }
}

export default {
  id: 'plato-garden-4',
  kind: 'story',
  layout: 'plain',
  title: {zh: '柏拉图学园 · 第 4 周', en: "Plato's Garden · Week 4"},
  reference: {zh: '这次，我又有了新想法', en: 'This Time, I Have Another Idea'},
  sources: {
    note: {
      zh: '根据课堂分享及教师提供的讨论方向整理成中英对照短文。',
      en: 'A bilingual passage based on the children’s sharing in class and the teacher’s discussion plan.',
    },
    links: [],
  },
  sections: [{
    id: '1-1', range: [1, 1],
    title: {zh: '这次，我又有了新想法', en: 'This Time, I Have Another Idea'},
    intro: {
      zh: '读一读大家的新计划，再想想你今天想先试的一件事。',
      en: 'Read about everyone’s plans, then think of one thing you would like to try today.',
    },
    questions: [
      {zh: '如果今天就能试一试，你最想先做什么？',
        en: 'If you could try something today, what would you most like to do first?'},
      {zh: '做这件事，你已经会一点什么了？',
        en: 'What can you already do, even a little, to help with this?'},
      {zh: '你接下来最想先学会哪一件小事？',
        en: 'What is one small thing you would most like to learn next?'},
    ],
  }],
  verses: units.map((unit, i) => ({id: 'plato-garden-4.' + (i + 1), n: i + 1, ...unit})),
  study: {},
  dict,
  aliases,
  suggested: ['计划', '加长轿车', '香蕉派', '手机套', '邀请', '已经'],
  audio: 'audio/plato-garden-4/manifest.json',
};
