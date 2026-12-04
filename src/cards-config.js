/**
 * 卡池、稀有度概率与包装配置文件（唯一数据入口）
 *
 * 本批为「妈祖」整卡直出：每张卡使用 fullArtImage 整张成品卡图，
 * 系统仍在卡图之上叠加全息闪膜（foil-holo / foil-glare / foil-clearcoat）
 * 与稀有度外圈光环（--aura-color）。
 *
 * 档位对外三档：001–005 蓝色卡(common) · 006–007 紫色卡(rare)
 *           008–012 炫彩卡(holo/ultra/secret)；内部仍保留五档权重与动效强度。
 */

export const PACK_BRAND = {
  logo: 'PRISM',
  seriesCode: 'ARCHIVE · S01',
  tearHint: '◀ TEAR SEAL ⟶',
  footerLeft: 'SERIES 01 // MAZU',
  footerRight: '5 FOIL CARDS',
  microSpec: 'METALLIZED EDITION · HOLO GUARANTEED',
  backHeadline: '12 Mazu Relics\nHolo Foil or Higher Guaranteed',
  backSpec: 'AUTHENTIC MYLAR FOIL PACK · LOT 2026-S01',
};

export const PACK_THEMES = [
  { name: 'COBALT', code: 'CBL-01', color: '#1e38dc', highlight: '#7ba2ff', shadow: '#081042' },
  { name: 'CRIMSON', code: 'CRM-02', color: '#cc292b', highlight: '#ff8566', shadow: '#3d070c' },
  { name: 'VIOLET', code: 'VLT-03', color: '#5928db', highlight: '#b594ff', shadow: '#180742' },
  { name: 'EMERALD', code: 'EMR-04', color: '#0b7d5e', highlight: '#63ebb9', shadow: '#04291f' },
  { name: 'OBSIDIAN', code: 'OBS-05', color: '#1d2336', highlight: '#8a9bc4', shadow: '#070912' },
  { name: 'ROSE', code: 'RSE-06', color: '#c42b74', highlight: '#ff91c7', shadow: '#3d0823' },
];

// 稀有度视觉与悬念光环定义
// 对外三档：common 蓝色卡 · rare 紫色卡 · holo/ultra/secret 炫彩卡
export const RARITY_META = {
  common: { rank: 1, aura: 'rgba(77, 155, 255, 0.55)', shockColor: '#6fb2ff', autoFlip: true },
  rare: { rank: 2, aura: 'rgba(155, 107, 255, 0.62)', shockColor: '#b58cff', autoFlip: false },
  holo: { rank: 3, aura: '#ff7ae6', shockColor: '#ff8ce6', autoFlip: false },
  ultra: { rank: 4, aura: '#ffd454', shockColor: '#ffd454', autoFlip: false },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false },
};

// 12 张妈祖整卡池（5 Common · 2 Rare · 2 Holo · 2 Ultra · 1 Secret）
export const CARD_POOL = [  {
    id: 'mazu-001',
    name: '妈祖 · 湄洲观潮',
    tag: 'MAZU',
    trait: '北宋湄洲少女，捧罗盘观海，心向慈济。',
    serial: '001/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: '蓝色卡',
    edgeColor: '#8c3a34',
    fullArtImage: 'assets/cards/card-001.webp',
  },
  {
    id: 'mazu-002',
    name: '妈祖 · 湄峰举火',
    tag: 'MAZU',
    trait: '未入封神榜，先作渡海灯。',
    serial: '002/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: '蓝色卡',
    edgeColor: '#8c3a34',
    fullArtImage: 'assets/cards/card-002.webp',
  },
  {
    id: 'mazu-003',
    name: '妈祖 · 悬壶济世',
    tag: 'MAZU',
    trait: '尚未封神的湄洲少女，精通医术，治病救人。',
    serial: '003/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: '蓝色卡',
    edgeColor: '#8c3a34',
    fullArtImage: 'assets/cards/card-003.webp',
  },
  {
    id: 'mazu-004',
    name: '妈祖 · 静观祸福',
    tag: 'MAZU',
    trait: '静坐占卜，预知祸福，心怀慈念。',
    serial: '004/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: '蓝色卡',
    edgeColor: '#8c3a34',
    fullArtImage: 'assets/cards/card-004.webp',
  },
  {
    id: 'mazu-005',
    name: '妈祖 · 乘席渡海',
    tag: 'MAZU',
    trait: '尚未封神的湄洲少女，乘席渡海救助遇险船工。',
    serial: '005/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: '蓝色卡',
    edgeColor: '#8c3a34',
    fullArtImage: 'assets/cards/card-005.webp',
  },
  {
    id: 'mazu-006',
    name: '妈祖 · 灵惠夫人',
    tag: 'MAZU',
    trait: '初封灵惠夫人的湄洲海神，护佑归帆与海途。',
    serial: '006/012',
    rarity: 'rare',
    rarityMark: '◆◆',
    rarityLabel: '紫色卡',
    edgeColor: '#2a4a7a',
    fullArtImage: 'assets/cards/card-006.webp',
  },
  {
    id: 'mazu-007',
    name: '妈祖 · 朱衣救难',
    tag: 'MAZU',
    trait: '初封灵惠夫人，朱衣踏云，于风浪中伸手救难。',
    serial: '007/012',
    rarity: 'rare',
    rarityMark: '◆◆',
    rarityLabel: '紫色卡',
    edgeColor: '#2a4a7a',
    fullArtImage: 'assets/cards/card-007.webp',
  },
  {
    id: 'mazu-008',
    name: '妈祖 · 祈雨润田',
    tag: 'MAZU',
    trait: '初封灵惠夫人，祈雨解旱，庇佑农渔。',
    serial: '008/012',
    rarity: 'holo',
    rarityMark: '◆◆◆',
    rarityLabel: '炫彩卡',
    edgeColor: '#3a3a8c',
    fullArtImage: 'assets/cards/card-008.webp',
  },
  {
    id: 'mazu-009',
    name: '妈祖 · 驱瘟护里',
    tag: 'MAZU',
    trait: '初封灵惠夫人，驱除瘟疫，庇佑乡里。',
    serial: '009/012',
    rarity: 'holo',
    rarityMark: '◆◆◆',
    rarityLabel: '炫彩卡',
    edgeColor: '#3a3a8c',
    fullArtImage: 'assets/cards/card-009.webp',
  },
  {
    id: 'mazu-010',
    name: '妈祖 · 圣灯引航',
    tag: 'MAZU',
    trait: '慈光引航，护佑海上平安。',
    serial: '010/012',
    rarity: 'ultra',
    rarityMark: '★★★',
    rarityLabel: '炫彩卡',
    edgeColor: '#b8860b',
    fullArtImage: 'assets/cards/card-010.webp',
  },
  {
    id: 'mazu-011',
    name: '妈祖 · 玉钺镇浪',
    tag: 'MAZU',
    trait: '统御四海风浪的镇海之神。',
    serial: '011/012',
    rarity: 'ultra',
    rarityMark: '★★★',
    rarityLabel: '炫彩卡',
    edgeColor: '#b8860b',
    fullArtImage: 'assets/cards/card-011.webp',
  },
  {
    id: 'mazu-012',
    name: '妈祖 · 慈航普渡',
    tag: 'MAZU',
    trait: '慈悲济世，救度危难，是为慈航普渡。',
    serial: '012/012',
    rarity: 'secret',
    rarityMark: '✦✦✦',
    rarityLabel: '炫彩卡',
    edgeColor: '#7a5aa8',
    fullArtImage: 'assets/cards/card-012.webp',
  },
];

/**
 * 生平五章：序幕叙事与图鉴成就进度共用。
 * rarity 与 CARD_POOL 分组一一对应，章节进度按该档已收录张数点亮。
 */
export const STORY_CHAPTERS = [
  {
    id: 'ch1',
    title: '湄洲少女',
    rarity: 'common',
    blurb: '北宋建隆年间，林默生于福建湄洲。生而神异，通医理、观星象、熟水性，常涉波涛，救人于风浪。',
  },
  {
    id: 'ch2',
    title: '初封显灵',
    rarity: 'rare',
    blurb: '朱衣踏云，于惊涛中伸手救难，护佑归帆海途。乡里感其功德，渐有灵惠夫人之号。',
  },
  {
    id: 'ch3',
    title: '庇佑乡邻',
    rarity: 'holo',
    blurb: '祈雨解旱，驱除瘟疫，田畴与渔灶皆赖其庇佑，香火自湄洲一方传遍沿海。',
  },
  {
    id: 'ch4',
    title: '镇海之神',
    rarity: 'ultra',
    blurb: '圣灯引航，玉钺镇浪，统御四海风波。舟子行船，望慈光而心安，遇险难而得济。',
  },
  {
    id: 'ch5',
    title: '慈航普渡',
    rarity: 'secret',
    blurb: '慈悲济世，救度危难，由湄洲女子终成四海共奉的海神。后世尊称天上圣母，香火绵延至今。',
  },
];
