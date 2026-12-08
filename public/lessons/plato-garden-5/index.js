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
  id: 'plato-garden-5',
  kind: 'story',
  layout: 'plain',
  title: {zh: '柏拉图学园 · 第 5 周', en: "Plato's Garden · Week 5"},
  reference: {zh: '大家的新计划', en: 'Everyone’s New Plans'},
  sources: {
    note: {
      zh: '根据课堂分享整理成中英对照短文，结尾为衔接讨论的创作。',
      en: 'A bilingual passage based on the children’s sharing in class, with an original ending to lead into the discussion.',
    },
    links: [],
  },
  sections: [{
    id: '1-1', range: [1, 1],
    title: {zh: '大家的新计划', en: 'Everyone’s New Plans'},
    intro: {
      zh: '读一读大家的计划，再想想你想和谁一起做什么。',
      en: 'Read about everyone’s plans, then think about what you would like to do and who you would like to do it with.',
    },
    questions: [
      {zh: '如果能坐上 Lucas 的加长轿车，你最想去车里的哪个地方？',
        en: 'If you could ride in Lucas’s limousine, where in the car would you most like to go?'},
      {zh: '如果请一位朋友来看你的计划，你最想给他看什么，或者和他一起做什么？',
        en: 'If you invited a friend to see your plans, what would you most like to show them or do together?'},
      {zh: '要做这件事，你想请谁帮一个忙？你会请他帮什么？',
        en: 'Who would you ask for help with this? What would you ask them to help with?'},
    ],
  }],
  verses: units.map((unit, i) => ({id: 'plato-garden-5.' + (i + 1), n: i + 1, ...unit})),
  study: {},
  dict,
  aliases,
  suggested: ['游泳池', '冰箱', '驾驶', '喂奶', '本子', '朋友'],
  audio: 'audio/plato-garden-5/manifest.json',
};
