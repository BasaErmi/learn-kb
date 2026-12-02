import type { TopicMeta } from '../registry'

export const meta: TopicMeta = {
  slug: 'nsvq',
  title: 'NSVQ：用噪声替代向量量化',
  summary: '训练时把量化换成 $\\hat z = z + \\|z - c\\| \\cdot u$：模长等于真实量化误差、方向随机。误差模长对 $z$ 和码字 $c$ 都可导，只用重建损失就能同时训练编码器和码本，不再需要 STE、codebook loss 和 commitment。',
  area: 'generative/autoencoder',
  tags: ['向量量化'],
  prereqs: ['vq-vae'],
  updated: '2026-11-27',
  steps: [
    { id: 'overview', title: '总览与记号' },
    { id: 'step-1', title: '1 · 要解决的问题' },
    { id: 'step-2', title: '2 · 用噪声替代量化' },
    { id: 'step-3', title: '3 · 梯度怎么流' },
    { id: 'step-4', title: '4 · 理解要点与对比' },
  ],
}
