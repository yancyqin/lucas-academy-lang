const paragraphs = [
  ['Today, Lucas has a new plan. He wants the longest limousine in the world because he thinks it is cool. He also wants to make lime green banana pies. “Why can’t banana pies be green?”',
    '今天/，/Lucas/ /有/了/新/计划/。/他/想要/世界/上/最/长/的/加长轿车/，/因为/觉得/很/酷/。/他/还/想/做/青柠绿色/的/香蕉派/：/“/香蕉派/为什么/不能/是/绿色/的/？/”'],
  ['Jennifer still wants to be a mom. Eliana used to want to be a makeup artist. This time, she wants to be an artist again.',
    '圆圆/还是/想/当/妈妈/。/Eliana/ /以前/想/当/化妆师/，/这次/又/想/当/艺术家/。'],
  ['Hosanna still wants to be a queen and buy a castle. She also wants to make lots of phone cases and invite everyone to come and visit.',
    'Hosanna/ /继续/想/当/女王/，/买/一/座/城堡/。/她/还/想/做/很多/手机套/，/邀请/大家/来/参观/。'],
  ['Some dreams have changed, and some are still the same. The teacher asks everyone to choose one thing they would like to try now, then think about what they can already do and what they would like to learn next.',
    '大家/想/做/的/事情/，/有/的/变/了/，/有/的/还/和/以前/一样/。/老师/请/大家/先/选/一/件/现在/就/想/试/的/事/，/再/想想/自己/已经/会/什么/，/还/想/学/什么/。'],
];

export const units = [{
  en: paragraphs.map(([en]) => en).join('\n'),
  tokens: paragraphs.map(([, zh]) => zh).join('/\n/').split('/'),
}];
