import type { TopicMeta } from '../registry'

export const meta: TopicMeta = {
  slug: 'attention-pooling',
  title: 'Attention Pooling：用可学习 query 做加权平均',
  summary: '用一个可学习的 query 去 attend 所有输入，按 softmax 权重 $\\alpha_i$ 加权平均成一个向量，是介于 mean pooling 和 max pooling 之间的软选择；实战里写成 MAP head（多头 cross-attention + LN + MLP 残差），按需求用 1 个、M 个或任务条件 query。',
  area: 'ml-basics/modules',
  tags: ['注意力'],
  prereqs: ['softmax'],
  updated: '2026-12-02',
  steps: [
    { id: 'overview', title: '总览与记号' },
    { id: 'step-1', title: '1 · 核心形式' },
    { id: 'step-2', title: '2 · 常用形式：MAP head' },
    { id: 'step-3', title: '3 · 什么时候用、怎么接' },
  ],
}
