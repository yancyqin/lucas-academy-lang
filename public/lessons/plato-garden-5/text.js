const paragraphs = [
  ['Lucas talked about his limousine again. Inside, he wants a swimming pool, a barbecue area, and a place to dive. He wants to put in two fridges and have two people drive, so everyone can have fun in the car too. Underneath the car, there should also be lots of wheels.',
    'Lucas/ /又/说起/了/他/的/加长轿车/。/车里/要/有/游泳池/、/烧烤/的/地方/，/还/要/有/一/个/可以/跳水/的/地方/。/他/想/放/两/个/冰箱/，/请/两/个/人/驾驶/，/让/大家/在/车里/也/能/玩/得/开心/。/车/下面/，/还/要/有/很多/车轮/。'],
  ['Jennifer still wants to be a mom. She wants to teach children to walk and eat. She also wants to learn how to feed them milk herself.',
    '圆圆/还是/想/当/妈妈/。/她/想/教/孩子/走路/、/吃饭/，/自己/也/要/学着/给/孩子/喂奶/。'],
  ['Hosanna wants to be the notebook queen and the phone case queen. Ethan wants to build very tall buildings, and Eliana still wants to be an artist.',
    'Hosanna/ /想/当/本子/女王/和/手机套/女王/。/Ethan/ /想/建/很/高/的/建筑/，/Eliana/ /继续/想/当/艺术家/。'],
  ['Bella still wants to draw. She also wants lots of squish. She would keep the ones she likes and give others to friends. She could also sell some to buy things she likes.',
    'Bella/ /继续/画画/。/她/还/想/有/很多/ /squish/，/自己/喜欢/的/留下/，/其他/的/送给/朋友/，/也/可以/卖掉/一些/，/买/自己/喜欢/的/东西/。'],
  ['Everyone’s plans are becoming more specific. The teacher asks everyone to think about who will be part of their plans and what they would like to do together.',
    '大家/的/计划/越来越/具体/了/。/老师/请/大家/想一想/，/自己/的/计划/里/会/有/哪些/人/，/自己/想/和/他们/一起/做/什么/。'],
];

export const units = [{
  en: paragraphs.map(([en]) => en).join('\n'),
  tokens: paragraphs.map(([, zh]) => zh).join('/\n/').split('/'),
}];
