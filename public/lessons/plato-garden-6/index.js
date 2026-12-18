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
  id: 'plato-garden-6',
  kind: 'story',
  layout: 'plain',
  title: {zh: '柏拉图学园 · 第 6 周', en: "Plato's Garden · Week 6"},
  reference: {zh: '这是谁的画？', en: 'Whose Picture Is This?'},
  sources: {
    note: {
      zh: '受课堂分享启发创作的双语故事，讲述学园里的一次画画接龙。',
      en: 'An original bilingual story about a drawing game at the academy, inspired by the children’s ideas in class.',
    },
    links: [],
  },
  sections: [{
    id: '1-1', range: [1, 1],
    title: {zh: '这是谁的画？', en: 'Whose Picture Is This?'},
    intro: {
      zh: '看看大家怎样接着画，再想想这幅画上该写谁的名字。',
      en: 'See what each person adds to the picture, then think about whose name belongs on it.',
    },
    questions: [
      {zh: '如果轮到你画，你会加上什么，让这条鱼拿到楼顶的旗子？',
        en: 'If it were your turn to draw, what would you add to help the fish get the flag on the roof?'},
      {zh: '如果你画的东西，被朋友改成了和你原来想的完全不一样的东西，你会有什么感觉？',
        en: 'How would you feel if a friend changed your drawing into something completely different from what you had in mind?'},
      {zh: '这幅画应该写谁的名字？为什么？',
        en: 'Whose name should we put on this picture? Why?'},
    ],
  }],
  verses: units.map((unit, i) => ({id: 'plato-garden-6.' + (i + 1), n: i + 1, ...unit})),
  study: {},
  dict,
  aliases,
  suggested: ['轮子', '楼顶', '起点', '翅膀', '主意', '作者'],
  audio: 'audio/plato-garden-6/manifest.json',
};
