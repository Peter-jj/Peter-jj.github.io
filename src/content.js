export const profile = {
  avatar: './images/jun-jiang.webp',
  degree: 'PhD Candidate in Intelligent Communication Systems',
  institution: 'Xi’an Jiaotong-Liverpool University',
  department: 'School of Advanced Technology',
  supervisor: 'Dr. Songge Xu',
  lab: 'GREAT Lab',
  location: 'Suzhou, China',
  email: 'jun.jiang25@student.xjtlu.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=rMBZtyoAAAAJ&hl=en',
  lab_url: 'https://xiongsongge.github.io/great-lab-preview/#/',
  github: 'https://github.com/GREAT-ISAC',
  education: [
    { degree: 'M.Sc. in Telecommunications Engineering', detail: 'Xidian University, 2023', time: '2020 – 2023' },
    { degree: 'B.Eng. in Communication Engineering', detail: 'Chang’an University, 2020', time: '2016 – 2020' }
  ]
}

const reviewerItems = [
  { short: 'IEEE ICC 2026', name: 'IEEE International Conference on Communications (ICC)', url: 'https://icc2026.ieee-icc.org/' },
  { short: 'IEEE TWC', name: 'IEEE Transactions on Wireless Communications (TWC)', url: 'https://www.comsoc.org/publications/journals/ieee-twc' },
  { short: 'IEEE JSTSP', name: 'IEEE Journal of Selected Topics in Signal Processing (JSTSP)', url: 'https://signalprocessingsociety.org/publications-resources/ieee-journal-selected-topics-signal-processing' }
]

export const content = {
  en: {
    name: 'Jun Jiang',
    nav: ['About', 'Research', 'Publications', 'Contact'],
    role: 'Researcher · Wireless Intelligence · Channel Foundation Models',
    intro: 'I study how channel representations can be learned once, and reused across tasks, scenarios, and signal domains.',
    bio: 'I am a PhD candidate at Xi’an Jiaotong-Liverpool University, supervised by Dr. Songge Xu. My current work focuses on channel foundation models, MIMO channel learning, integrated sensing and communication, and AI-native RAN for future networks.',
    profileTitle: 'About',
    profileItems: ['Channel foundation models', 'MIMO channel learning', 'Integrated sensing & communication'],
    affiliation: profile.institution,
    researchEyebrow: 'Research',
    researchTitle: 'Working on channel foundations that go beyond a single dataset or task.',
    researchLead: 'Most wireless AI today is trained per scenario. I want representations that are robust enough to transfer across frequency bands, array sizes, mobility patterns, and downstream tasks — without full retraining.',
    researchAreas: [
      { title: 'Channel foundation models', text: 'Self-supervised pre-training objectives that learn reusable channel structure from large-scale CSI datasets.' },
      { title: 'Channel modeling & extrapolation', text: 'Prediction, reconstruction, and cross-domain generalization for MIMO and time-varying channels.' },
      { title: 'AI-native 6G systems', text: 'Joint learning of communication, sensing, positioning, and resource control inside a unified model.' }
    ],
    architectureEyebrow: 'Featured framework',
    architectureTitle: 'A unified framework for channel foundation models',
    architectureCaption: 'CFMs learn universal channel representations from heterogeneous data and adapt them to downstream heads. The figure below summarizes the pre-training and task adaptation pipeline from our survey paper.',
    architectureAlt: 'Framework of channel foundation model pre-training and downstream task adaptation',
    viewPaper: 'Read the survey',
    scholar: 'Google Scholar', lab: 'GREAT Lab', github: 'GitHub',
    publicationsEyebrow: 'Publications', publicationsTitle: 'Selected papers', viewOnScholar: 'Full list on Scholar',
    paper: 'Paper', code: 'Code',
    serviceTitle: 'Peer review', reviewerItems,
    contactEyebrow: 'Contact', contactTitle: 'Open for collaboration',
    contactLead: 'If you work on channel modeling, foundation models for wireless, or integrated sensing and communication, feel free to reach out.',
    email: 'Email',
    footer: 'Jun Jiang · Wireless Intelligence', menu: 'Open navigation', close: 'Close navigation'
  },
  zh: {
    name: '蒋骏',
    nav: ['关于', '研究', '论文', '联系'],
    role: '研究者 · 无线智能 · 信道基础模型',
    intro: '我在研究"一次学习、多任务复用"的信道表征：跨场景、跨频段、跨任务都能用。',
    bio: '西交利物浦大学智能通信系统方向在读博士生，导师为徐松阁老师。近期工作集中在信道基础模型、MIMO 信道学习、通信感知一体化，以及面向未来网络的 AI 原生 RAN。',
    profileTitle: '关于',
    profileItems: ['信道基础模型', 'MIMO 信道学习', '通信感知一体化'],
    affiliation: profile.institution,
    researchEyebrow: '研究',
    researchTitle: '希望做出能跨数据集、跨任务迁移的信道基础能力。',
    researchLead: '今天大多数无线 AI 都依赖单一场景重训。我希望信道表征能在频段、阵列规模、移动模式、下游任务之间稳定迁移，而不必每次重新训练一套模型。',
    researchAreas: [
      { title: '信道基础模型', text: '从大规模 CSI 数据出发，设计自监督预训练目标，让模型学到可复用的信道结构。' },
      { title: '信道建模与外推', text: '面向 MIMO 和时变信道的预测、重建与跨域泛化。' },
      { title: 'AI 原生 6G 系统', text: '在统一建模框架下做通信、感知、定位与资源控制的联合学习。' }
    ],
    architectureEyebrow: '代表框架',
    architectureTitle: '信道基础模型统一框架',
    architectureCaption: '信道基础模型从异构数据中学习通用表征，再适配到下游任务头。下图总结了我们 survey 里提出的预训练与任务适配流程。',
    architectureAlt: '信道基础模型预训练与下游任务适配框架图',
    viewPaper: '阅读 Survey',
    scholar: 'Google Scholar', lab: 'GREAT 实验室', github: 'GitHub',
    publicationsEyebrow: '论文', publicationsTitle: '代表论文', viewOnScholar: '在 Scholar 看完整列表',
    paper: '论文', code: '代码',
    serviceTitle: '审稿经历', reviewerItems,
    contactEyebrow: '联系', contactTitle: '欢迎合作',
    contactLead: '如果你的工作涉及信道建模、无线基础模型或通信感知一体化，欢迎邮件联系。',
    email: '邮箱',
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
