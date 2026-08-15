export const profile = {
  avatar: './images/jun-jiang.webp',
  institution: 'Xi’an Jiaotong-Liverpool University',
  email: 'jun.jiang25@student.xjtlu.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=rMBZtyoAAAAJ&hl=en',
  lab: 'https://xiongsongge.github.io/great-lab-preview/#/',
  github: 'https://github.com/GREAT-ISAC'
}

const reviewerItems = [
  { short: 'IEEE ICC', name: 'IEEE International Conference on Communications (ICC)', url: 'https://icc2026.ieee-icc.org/' },
  { short: 'IEEE TWC', name: 'IEEE Transactions on Wireless Communications (TWC)', url: 'https://www.comsoc.org/publications/journals/ieee-twc' },
  { short: 'IEEE JSTSP', name: 'IEEE Journal of Selected Topics in Signal Processing (JSTSP)', url: 'https://signalprocessingsociety.org/publications-resources/ieee-journal-selected-topics-signal-processing' }
]

export const content = {
  en: {
    name: 'Jun Jiang',
    nav: ['About', 'Research', 'Publications', 'Contact'],
    role: 'Wireless Intelligence · Channel Foundation Models',
    affiliation: 'Xi’an Jiaotong-Liverpool University',
    intro: 'Developing generalizable intelligence for wireless communication and sensing.',
    bio: 'Research spans channel foundation models, MIMO channel learning, integrated sensing and communication, wireless positioning, and AI-native RAN.',
    profileTitle: 'Research focus',
    profileItems: ['Channel foundation models', 'MIMO channel intelligence', 'Integrated sensing & communication'],
    researchEyebrow: 'Research',
    researchTitle: 'Reusable representations for intelligent wireless systems.',
    researchLead: 'Learning transferable channel representations that connect wireless data with communication and sensing tasks.',
    researchAreas: [
      { title: 'Channel foundation models', text: 'Self-supervised pre-training for transferable channel representations.' },
      { title: 'Channel modeling & extrapolation', text: 'Prediction and reconstruction of MIMO and time-varying channels.' },
      { title: 'AI-native 6G systems', text: 'Unified learning across communication, sensing, positioning, and resource control.' }
    ],
    architectureEyebrow: 'Concept',
    architectureTitle: 'Channel foundation models for transferable wireless intelligence',
    architectureCaption: 'A unified channel representation adapted across physical-layer tasks and deployment scenarios.',
    architectureNodes: ['Multi-domain channel data', 'Channel foundation model', 'Task adaptation'],
    tasks: ['Prediction & extrapolation', 'Sensing & positioning', 'Network optimization'],
    scholar: 'Google Scholar', lab: 'GREAT Lab', github: 'GREAT Wireless AI',
    publicationsEyebrow: 'Publications', publicationsTitle: 'Selected work', viewOnScholar: 'All publications',
    paper: 'Paper', code: 'Code',
    serviceTitle: 'Professional service', reviewerItems,
    contactEyebrow: 'Contact', contactTitle: 'Research and collaboration', email: 'Email',
    footer: 'Jun Jiang · Wireless Intelligence', menu: 'Open navigation', close: 'Close navigation'
  },
  zh: {
    name: '蒋骏',
    nav: ['关于', '研究', '论文', '联系'],
    role: '无线智能 · 信道基础模型',
    affiliation: '西交利物浦大学',
    intro: '面向无线通信与感知，构建具有泛化能力的智能模型。',
    bio: '研究聚焦信道基础模型、MIMO 信道学习、通信感知一体化、无线定位与 AI 原生 RAN。',
    profileTitle: '研究重点',
    profileItems: ['信道基础模型', 'MIMO 信道智能', '通信感知一体化'],
    researchEyebrow: '研究',
    researchTitle: '面向智能无线系统的可复用表征。',
    researchLead: '学习可迁移的信道表征，连接无线数据与通信、感知任务。',
    researchAreas: [
      { title: '信道基础模型', text: '通过自监督预训练获得可迁移的信道表征。' },
      { title: '信道建模与外推', text: '面向 MIMO 与时变信道的预测和重建。' },
      { title: 'AI 原生 6G 系统', text: '统一学习通信、感知、定位与资源控制。' }
    ],
    architectureEyebrow: '概念框架',
    architectureTitle: '面向可迁移无线智能的信道基础模型',
    architectureCaption: '学习统一的信道表征，并适配不同物理层任务与部署场景。',
    architectureNodes: ['多域信道数据', '信道基础模型', '任务适配'],
    tasks: ['预测与外推', '感知与定位', '网络优化'],
    scholar: 'Google Scholar', lab: 'GREAT 实验室', github: 'GREAT Wireless AI',
    publicationsEyebrow: '论文', publicationsTitle: '代表成果', viewOnScholar: '全部论文',
    paper: '论文', code: '代码',
    serviceTitle: '学术服务', reviewerItems,
    contactEyebrow: '联系', contactTitle: '研究与合作', email: '邮箱',
    footer: '蒋骏 · 无线智能', menu: '打开导航', close: '关闭导航'
  }
}

export const publications = [
  {
    year: '2026',
    title: 'CSI-MAE: A Masked Autoencoder-Based Channel Foundation Model',
    authors: 'J. Jiang, X. Ruan, S. Xu',
    venue: 'arXiv:2601.03789',
    paper: 'https://arxiv.org/abs/2601.03789',
    resource: { url: 'https://github.com/GREAT-ISAC/CSI-MAE' }
  },
  {
    year: '2025',
    title: 'A MIMO Wireless Channel Foundation Model via CIR-CSI Consistency',
    authors: 'J. Jiang, W. Yu, Y. Li, Y. Gao, S. Xu',
    venue: 'IEEE ICMLCN 2025',
    paper: 'https://doi.org/10.1109/ICMLCN64995.2025.11140262',
    resource: { url: 'https://github.com/GREAT-ISAC/CSI-CLIP' }
  },
  {
    year: '2025',
    title: 'Towards Channel Foundation Models (CFMs): Motivations, Methodologies and Opportunities',
    authors: 'J. Jiang, Y. Gao, X. Wu, S. Xu',
    venue: 'arXiv:2507.13637',
    paper: 'https://arxiv.org/abs/2507.13637',
    resource: { url: 'https://github.com/GREAT-ISAC/Awesome-Channel-Foundation-Models', label: 'Awesome' }
  },
  {
    year: '2025',
    title: 'Enhanced Fingerprint-Based Positioning With Practical Imperfections: Deep Learning-Based Approaches',
    authors: 'S. Xu, J. Jiang, W. Yu, Y. Gao, G. Pan, S. Mu, Z. Ai, Y. Gao, P. Jiang, C.-X. Wang',
    venue: 'IEEE Wireless Communications',
    paper: 'https://doi.org/10.1109/MWC.2025.3600205'
  },
  {
    year: '2025',
    title: 'MTCA: Multi-Task Channel Analysis for Wireless Communication',
    authors: 'J. Jiang, W. Yu, Y. Gao, S. Xu',
    venue: 'IEEE VTC2025-Fall',
    paper: 'https://doi.org/10.1109/VTC2025-Fall65116.2025.11310525'
  }
]
