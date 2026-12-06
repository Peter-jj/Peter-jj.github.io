const cfmSurveyUrl = 'https://arxiv.org/abs/2507.13637'

export const profile = {
  email: 'Jun.Jiang25@student.xjtlu.edu.cn',
  advisor: 'https://www.xjtlu.edu.cn/en/research/suzhou-key-lab/laboratory-of-cognitive-computation-and-applied-technology/research-team#:~:text=Professor%20Shugong%20Xu',
  scholar: 'https://scholar.google.com/citations?user=rMBZtyoAAAAJ&hl=en',
  lab: 'https://xiongsongge.github.io/great-lab-preview/#/',
  github: 'https://github.com/GREAT-ISAC'
}

export const copy = {
  en: {
    name: 'Jun Jiang', otherName: '蒋骏', nav: { profile: 'Profile', publications: 'Publications', service: 'Service' },
    advisorLead: 'I am a PhD student advised by ', advisorName: 'Professor Shugong Xu', period: '.',
    interests: 'My research focuses on (wireless) channel foundation models, AI-RAN, and integrated sensing and communication at low altitudes.',
    themesHeading: 'Research themes',
    themes: [
      {
        title: '(Wireless) channel foundation models',
        text: 'Pretraining on large-scale wireless channel data to learn representations that transfer across propagation environments, system configurations, and downstream tasks.',
        reading: [['clip', 'CSI-CLIP'], ['bench', 'CFM-Bench'], ['survey', 'Towards CFMs (survey)', cfmSurveyUrl]]
      },
      {
        title: 'AI-RAN',
        text: 'Deploying learned physical-layer algorithms on an NVIDIA Aerial testbed and running AI and RAN workloads together for embodied AI applications.'
      },
      {
        title: 'Low-altitude ISAC',
        text: 'Identifying non-cooperative drones from multimodal observations and estimating their positions with retrieval-augmented methods.'
      }
    ],
    serviceHeading: 'Academic service', journalReview: 'Journal and magazine reviewer', conferenceReview: 'Conference reviewer',
    contact: 'Email me',
    papers: 'Publications', all: 'All', journals: 'Journals', conferences: 'Conferences', preprints: 'arXiv',
    paper: 'Paper', preprint: 'Preprint', code: 'Code', collection: 'Reading list',
    links: 'Academic links', top: 'Back to top', menu: 'Menu', close: 'Close', skip: 'Skip to content', filters: 'Filter publications', lab: 'GREAT Lab'
  },
  zh: {
    name: '蒋骏', otherName: 'Jun Jiang', nav: { profile: '简介', publications: '学术论文', service: '学术服务' },
    advisorLead: '我是一名博士研究生，师从', advisorName: '徐树公教授', period: '。',
    interests: '我的研究方向包括（无线）信道基础模型、AI-RAN 和低空通感。',
    themesHeading: '研究方向',
    themes: [
      {
        title: '（无线）信道基础模型',
        text: '利用大规模无线信道数据预训练模型，学习可跨场景、跨配置、跨任务复用的信道表征。',
        reading: [['clip', 'CSI-CLIP'], ['bench', 'CFM-Bench'], ['survey', 'Towards CFMs（综述）', cfmSurveyUrl]]
      },
      {
        title: 'AI-RAN',
        text: '搭建 NVIDIA Aerial 实验平台，用 AI 算法替代部分物理层处理模块，并面向具身智能应用协同部署 AI 与 RAN 工作负载。'
      },
      {
        title: '低空通感',
        text: '融合多模态观测识别非合作无人机，并利用检索增强方法估计其位置。'
      }
    ],
    serviceHeading: '学术服务', journalReview: '期刊审稿人', conferenceReview: '会议审稿人',
    contact: '邮件联系',
    papers: '学术论文', all: '全部', journals: '期刊', conferences: '会议', preprints: 'arXiv',
    paper: '论文', preprint: '预印本', code: '代码', collection: '文献列表',
    links: '学术链接', top: '回到顶部', menu: '导航', close: '关闭', skip: '跳到正文', filters: '筛选论文', lab: 'GREAT 实验室'
  }
}

export const papers = [
  {
    id: 'survey', group: 'preprints', venue: 'arXiv',
    citation: { count: 30, source: 'https://openalex.org/W4416834007' },
    title: 'Towards Channel Foundation Models (CFMs): Motivations, Methodologies and Opportunities',
    authors: 'J. Jiang, Y. Gao, X. Wu, S. Xu',
    links: [['preprint', cfmSurveyUrl], ['collection', 'https://github.com/GREAT-ISAC/Awesome-Channel-Foundation-Models']]
  },
  {
    id: 'bench', group: 'preprints', venue: 'arXiv',
    citation: { count: 0, source: 'https://openalex.org/W7169689015' },
    title: 'CFM-Bench: A Unified Multi-Domain, Multi-Task Benchmark for Channel Foundation Models',
    authors: 'Y. Gao, W. Yu, J. Jiang, Y. Li, X. Guo, S. Xu', links: [['preprint', 'https://arxiv.org/abs/2607.14975']]
  },
  {
    id: 'codec', group: 'conferences', venue: 'IEEE GLOBECOM',
    title: 'CsiCodec: A Neural Codec for End-to-End Channel Feedback', note: ['First author', '第一作者'], links: []
  },
  {
    id: 'beam', group: 'journals', venue: 'IEEE Transactions on Network Science and Engineering',
    citation: { count: 5, source: 'https://openalex.org/W7161849676' },
    title: 'Generalizable and Robust Beam Prediction for 6G Networks: An Deep-Learning Framework With Positioning Feature Fusion',
    authors: 'Y. Jin, Y. Li, J. Jiang, Y. Gao, S. Liu, J. Du, Z. Yang, S. Xu', links: [['paper', 'https://doi.org/10.1109/TNSE.2026.3695479']]
  },
  {
    id: 'release19', group: 'journals', venue: 'IEEE Network',
    citation: { count: 4, source: 'https://openalex.org/W7138264551' },
    title: 'AI/ML for Mobile Networks: Release 19 Status and Future Challenges',
    authors: 'Y. Gao, X. Wu, J. Jiang, B. Hu, J. Du, Q. Ye, S. Zhang, F. R. Yu, S. Xu',
    links: [['paper', 'https://doi.org/10.1109/MNET.2026.3730405']]
  },
  {
    id: 'mae', group: 'preprints', venue: 'arXiv',
    citation: { count: 14, source: 'https://openalex.org/W7119520442' },
    title: 'CSI-MAE: A Masked Autoencoder-Based Channel Foundation Model', authors: 'J. Jiang, X. Ruan, S. Xu',
    links: [['preprint', 'https://arxiv.org/abs/2601.03789'], ['code', 'https://github.com/GREAT-ISAC/CSI-MAE']]
  },
  {
    id: 'clip', group: 'conferences', venue: 'IEEE ICMLCN',
    citation: { count: 48, source: 'https://openalex.org/W4413967571' },
    title: 'A MIMO Wireless Channel Foundation Model via CIR-CSI Consistency', authors: 'J. Jiang, W. Yu, Y. Li, Y. Gao, S. Xu',
    links: [['paper', 'https://doi.org/10.1109/ICMLCN64995.2025.11140262'], ['code', 'https://github.com/GREAT-ISAC/CSI-CLIP']]
  },
  {
    id: 'mtca', group: 'conferences', venue: 'IEEE VTC-Fall',
    citation: { count: 6, source: 'https://openalex.org/W7118691286' },
    title: 'MTCA: Multi-Task Channel Analysis for Wireless Communication', authors: 'J. Jiang, W. Yu, Y. Gao, S. Xu',
    links: [['paper', 'https://doi.org/10.1109/VTC2025-Fall65116.2025.11310525']]
  },
  {
    id: 'fingerprint', group: 'journals', venue: 'IEEE Wireless Communications · Early Access',
    citation: { count: 19, source: 'https://openalex.org/W4415293202' },
    title: 'Enhanced Fingerprint-Based Positioning With Practical Imperfections: Deep Learning-Based Approaches',
    authors: 'S. Xu, J. Jiang, W. Yu, Y. Gao, G. Pan, S. Mu, Z. Ai, Y. Gao, P. Jiang, C.-X. Wang',
    links: [['paper', 'https://doi.org/10.1109/MWC.2025.3600205']]
  }
]

export const reviewVenues = {
  journalReview: [
    ['TWC', 'IEEE Transactions on Wireless Communications'],
    ['IEEE WC', 'IEEE Wireless Communications'],
    ['TMLCN', 'IEEE Transactions on Machine Learning in Communications and Networking'],
    ['JSTSP', 'IEEE Journal of Selected Topics in Signal Processing']
  ],
  conferenceReview: [
    ['ICC', 'IEEE International Conference on Communications'],
    ['WCNC', 'IEEE Wireless Communications and Networking Conference']
  ]
}
