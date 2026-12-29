/** Language-independent facts. All visible copy lives in src/i18n/. */
export const profile = {
  name: 'Yixuan Zhuang',
  email: 'yixuan@yixuanzhuang.com',
  github: 'https://github.com/Fduzyx',
  // Public profile snapshot supplied by the owner. When it changes, also update
  // ai.tokensValue, ai.tokensExpansion and ai.snapshotDate in every src/i18n dictionary.
  aiPractice: {
    url: 'https://chatgpt.com/u/yixuanzhuang',
    snapshotDate: '2026-12',
    skills: '60',
    // The badge updates itself from Tokscale; it counts Claude Code only and is never added to Codex.
    claudeCode: {
      title: 'Claude Code',
      url: 'https://tokscale.ai/u/Fduzyx',
      badge: 'https://tokscale.ai/api/badge/Fduzyx/svg?metric=tokens&compact=1&label=Claude%20Code',
    },
  },
  cv: '/Yixuan_Zhuang_CV.pdf',
} as const;
