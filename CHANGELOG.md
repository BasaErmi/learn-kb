# 变更日志

## [2026-12-02] - Changed
- Attention Pooling 第 2 步的 MAP head 图重画得更细：输入过 LN 后投影并按头切分，每个头单独打分、softmax、加权求和（各头的权重分布不同），拼接后经 $W_O$ 得到 $z'$；后半段 LN + MLP 残差单独成一行。

## [2026-12-02] - Added
- 新专题《Attention Pooling：用可学习 query 做加权平均》（`attention-pooling`，新子领域“机器学习基础 › 网络模块”，标签：注意力，前置 Softmax）。按笔记精简成 3 步：核心形式 → 常用形式 MAP head → 什么时候用、怎么接；不加复习区和交互演示。
  - 6 张 SVG：三种池化的权重对比（示意）、单头 attention pooling 计算流程、MAP head 结构、四种常见接法、policy 读出的三种形态、选择接法的五个问题。
  - UniVLA 第 5 步的动作解码器链到本专题，UniVLA 的前置专题加上它。
  - 相关文件：`src/topics/attention-pooling/`、`tests/e2e/attention-pooling.spec.ts`、`src/topics/taxonomy.ts`、`src/topics/registry.ts`、`src/topics/registry.test.ts`、`src/topics/univla/`、`scripts/publish-exclude.txt`。

## [2026-11-27] - Changed
- NSVQ：去掉二维交互演示和它的计算库；第 3 步按“先算 $\partial\mathcal{L}/\partial r$、再看 $r$ 怎么随 $c$ 和 $z$ 变”两步重写，加一张示意图（码字和 $z$ 各往哪动）和一张对照表（码字、编码器的两项各相当于 VQ-VAE 里的哪一项）。

## [2026-11-27] - Added
- 新专题《NSVQ：用噪声替代向量量化》（`nsvq`，生成模型 › 自编码器与离散表示，前置 VQ-VAE）。按笔记精简成 4 步：要解决的问题 → 用噪声替代量化 → 梯度怎么流 → 理解要点与对比；不加复习区。
  - 5 张 SVG：VQ-VAE + STE 与 NSVQ 的梯度路径对比、噪声的几何（$c$ 在噪声圆上）、训练与推理、计算图与各节点收到的梯度、噪声随训练收缩（示意）。
  - LAPA 的 NSVQ 旁注改为链到 NSVQ 第 3 步，LAPA 的前置专题加上 NSVQ；VQ-VAE 第 7 步提到 NSVQ 处加链接。
  - 相关文件：`src/topics/nsvq/`、`tests/e2e/nsvq.spec.ts`、`src/topics/registry.ts`、`src/topics/lapa/`、`src/topics/vq-vae/index.mdx`、`scripts/publish-exclude.txt`。

## [2026-11-26] - Changed
- VQ-VAE 第 3 步：STE 前向 / 反向图重画，前向和反向按列对齐，反向在量化处分成“链式法则乘 0”和“STE 乘 $I$”两路；新增交互演示“把量化误差看成噪声”，对比直线梯度 $\mathcal{L}'(z_e)$ 与 STE 梯度 $\mathcal{L}'(z_q)$，并画出 $\varepsilon(z_e)$ 的锯齿，码字越密两者越接近。
- VQ-VAE 第 3 步的 STE 演示重做：链式法则和 STE 两条道从同一起点并排走，每条道画出反向用的斜率（0 对比 1）、这一步的梯度计算和 $z_e$ 的去向；正文在演示前补一句说明要看什么。
- 修复 VQ-VAE 两个演示：STE 演示收敛后停止计步；码本损失与 commitment 演示加入代替重建损失的锚定项，$z_e$ 不再被 commitment 一路拉到码字上。

## [2026-11-26] - Added
- 新专题《VQ-VAE：离散潜变量的自编码器》（`vq-vae`，新子领域“生成模型 › 自编码器与离散表示”，标签：向量量化、图像生成、信息论）。概念类版式，在学习笔记基础上精简，共 7 步：为什么要离散潜变量 → 码本与最近邻量化 → STE → 损失函数的三项 → KL 项去哪了 → 学习先验并生成 → 死码字与 EMA，附公式速查、易错点、自测卡片。
  - 8 张 SVG：AE / VAE / VQ-VAE 结构对比、先验空洞（示意）、逐位置量化成索引网格、STE 的前向与反向、三项损失的梯度去向、两阶段训练与生成、死码字（示意）、后续发展脉络。
  - 3 个交互演示（数值由 `lib/vq.ts` 计算并有单元测试）：拖动 $z_e$ 看 Voronoi 量化、一维 STE 逐步走（对比真实梯度）、码本损失与 commitment 逐步拉动（含死码字）。
  - 笔记第 7 步只细讲死码字和 EMA，VQ-VAE-2、VQGAN、LDM、LAPA 压成一节，链到 LDM 的 VQ-reg 和 LAPA 第 2 步；第 6 步链到交叉熵专题。LAPO 的前置专题加上 VQ-VAE。
  - 相关文件：`src/topics/vq-vae/`、`tests/e2e/vq-vae.spec.ts`、`src/topics/taxonomy.ts`、`src/topics/registry.ts`、`src/topics/lapo/meta.ts`、`src/styles/demo.css`、`scripts/publish-exclude.txt`。

## [2026-11-24] - Changed
- UniVLA 第 2 步的 LAM 图改为可在 Stage 1 / Stage 2 之间切换：骨架相同，Stage 1 编码器多拼语言 $\ell$，Stage 2 换成 $a_{TC}$ 并画出冻结的 $\mathrm{VQ}_{TI}$ 和新的 $\mathrm{VQ}_{TC}$。原图画的是论文里不存在的不带语言的 LAM。`DiagramFigure` 新增 `controls` 插槽。相关文件：`src/topics/univla/demos/LAMFigure.tsx`、`src/kb/components/Diagram.tsx`、`src/styles/demo.css`。

## [2026-11-24] - Added
- 新专题《UniVLA：以任务为中心的潜动作》（`univla`，具身智能 › 潜在动作，前置 LAPA）。论文带读类版式，共 7 步：动机与三阶段框架 → LAM 骨架与 DINOv2 特征空间 → 两阶段语言解耦 → 策略预训练 → 下游适配 → 主要实验结果 → LAM 的证据与消融。
  - 7 张 SVG：三阶段流水线、LAM 骨架（DINOv2、query token、VQ、不看历史帧的解码器）、Stage 1 / Stage 2 输入输出对比、目标帧信息在两个阶段走哪条通道（示意）、策略预训练（离线打标签与 ACT token）、动作解码器（两次 attention pooling）、历史潜动作在训练和推理时的来源。
  - 论文原图：图 1–10、A-1、A-2，图 A-1 和 A-2 用分段按钮切换。笔记的“局限性与我的疑问”一章不放；笔记里对机制的澄清和对证据的点评按 Guanlin 的意思保留。
  - 第 1 步链回 LAPA。
  - 相关文件：`src/topics/univla/`、`public/images/univla/`、`tests/e2e/univla.spec.ts`、`src/topics/registry.ts`、`scripts/publish-exclude.txt`。

## [2026-11-19] - Added
- 新专题《LAPA：用潜在动作预训练 VLA》（`lapa`，具身智能 › 潜在动作，前置 LAPO，新标签 VLA）。论文带读类版式，共 5 步：问题与核心思路 → LAQ → 潜在预训练与动作微调 → 实验设置与主结果 → 消融与潜在动作分析。
  - 6 张 SVG：三阶段流水线、LAQ 编码器与解码器（做差、CNN 定序列长度、量化、NSVQ、cross-attention）、$8^4$ 与 $256^7$ 的空间对比、做差带来的偏置（示意）、预训练到微调只换一层头、潜在动作与单步动作的时间粒度（示意）。
  - 论文原图：图 1–9、12–16，图 12 和图 13 用分段按钮切换。NSVQ 的梯度细节和 LWM 主干放在旁注，NSVQ 留待单独条目。
  - LAPA 第 1、3 步链回 LAPO 第 5 步。
  - 相关文件：`src/topics/lapa/`、`public/images/lapa/`、`tests/e2e/lapa.spec.ts`、`src/topics/registry.ts`、`src/topics/taxonomy.ts`、`scripts/publish-exclude.txt`。

## [2026-11-19] - Changed
- 架构图积木从 `src/topics/lapo/demos/diagram.tsx` 移到 `src/kb/components/Diagram.tsx`；论文原图组件 `PaperFigure`、`PaperFigTabs` 移到 `src/kb/components/PaperFigure.tsx` 并注册进 MDX 全局组件，`src` 改为相对 `public/` 的完整路径。LAPO 页面内容不变。

## [2026-11-13] - Added
- 新专题《LAPO：从无标签视频学潜在动作》（`lapo`，新领域“具身智能 › 潜在动作”，新标签：模仿学习、强化学习、向量量化、世界模型）。这是第一个论文带读类专题，共 7 步：要解决的问题 → IDM + FDM → 信息瓶颈 → 向量量化 → 三阶段流水线 → 实验结果 → 潜在空间。
  - 按论文类专题的版式做（见 ADR-004）：没有公式速查、易错点、自测卡片和计算演示；笔记里的思考题和补充问答融进正文或旁注。
  - 7 张 SVG 架构图：以往伪标签路线与 LAPO 的对比、IDM/VQ/FDM 的连接与输入、$o_{t+1}$ 里哪些信息必须经过 $z_t$（示意）、VQ 的前向与 straight-through 及 48 bit 容量对比、状态依赖的例子（示意）、三阶段流水线、在线解码的 SL 头与 RL 头。
  - 论文原图：图 1（Miner 的潜在空间）、图 2、图 3 与图 4/6（平均和逐个游戏用分段按钮切换）、图 5；图 5 与图 7 按游戏切成 32 格，做成“有 VQ / 无 VQ”逐游戏并排对照。
  - LDM 第 2 步的 VQ 段落前加了锚点 `vq-reg`，LAPO 第 5 步的旁注链过去。
  - 相关文件：`src/topics/lapo/`、`public/images/lapo/`、`src/topics/registry.ts`、`src/topics/taxonomy.ts`、`src/styles/tokens.css`、`src/styles/demo.css`、`tests/e2e/lapo.spec.ts`、`tests/e2e/kb.spec.ts`、`scripts/publish-exclude.txt`。

## [2026-10-27] - Added
- 新专题《交叉熵》（`cross-entropy`，机器学习基础 › 概率输出与损失，前置 Softmax，新标签“信息论”）。共 4 步：信息量与熵 → 交叉熵与 KL 散度 → 用在分类上（$-\log p_c$ 与最大似然）→ 为什么不用 MSE。
  - 三个交互演示：熵（拖动 4 类天气分布，看每类对熵的贡献）、交叉熵 = 熵 + KL（同时调 $P$、$Q$，堆叠条显示分解，可交换 $P$、$Q$ 看不对称）、二分类 MSE 与交叉熵的梯度（梯度随 $z$ 的曲线和从 $z = -6$ 出发的梯度下降轨迹）。
  - 计算在 `lib/crossEntropy.ts`，单元测试锁住了正文引用的全部数值。
  - Softmax 第 4 步加了指向本专题第 3 步的链接；本专题第 3、4 步链回 Softmax 第 1、4 步。
  - 相关文件：`src/topics/cross-entropy/`、`src/topics/registry.ts`、`src/topics/taxonomy.ts`、`tests/e2e/cross-entropy.spec.ts`、`scripts/publish-exclude.txt`。

## [2026-10-27] - Changed
- Softmax 总览重写：要点框只留定义和两条核心性质；导语改成从用途讲起、按“是什么 → 为什么叫 soft max → 用起来要过的两关”展开，不再提注意力。1.2 节先给出 softmax 的定义，再讲分子、分母各满足哪条要求，“为什么必须取指数”移到演示之前。

## [2026-10-27] - Changed
- Softmax 第 5 步改为以饱和为主线，标题改为“softmax 的饱和”。
  - 新增 5.2「差值一大，分布就被锁死」：用 $(1002, 980)$ 和 $(1.002, 0.980)$ 两组相对差相同、绝对差差 1000 倍的 logits，说明 softmax 只看绝对差、对缩放敏感，并附一张左右对照的嵌入图（`ScaleFigure`）。
  - 饱和一节补上与上面例子的衔接；交叉熵一节压短。
  - 注意力压成最后一小节「例子：注意力里的 $\sqrt{d_k}$」，方差推导合成一行。
  - 删除注意力缩放交互演示、模拟函数 `attentionSim` 及其测试，以及“为什么不直接除以维度”旁注。
  - 容易混淆改为“饱和和溢出是两回事”，检验题换成 $p = (0.98, 0.01, 0.01)$ 的 Jacobian。单元测试锁住了新例子的数值。
  - 相关文件：`src/topics/softmax/`、`tests/e2e/softmax.spec.ts`。

## [2026-10-27] - Changed
- Softmax 第 3 步重新梳理。
  - 要点框改成三点：平移不变、直接算会出 nan、先减最大值。
  - 正文保留平移不变的推导，并补出“取 $c = -m$”这一步，说明减最大值后的式子为什么和原式相等。
  - 减最大值的效果分三点列出：分子不会上溢、分母不会是 0、个别项下溢无妨。
  - 删除 float32 溢出交互演示和对应的 e2e 测试，以及只给它用的 `torchNum`、`.is-bad` 表格样式。
  - 相关文件：`src/topics/softmax/index.mdx`、`src/topics/softmax/demos/`、`src/styles/demo.css`、`tests/e2e/softmax.spec.ts`。

## [2026-10-27] - Changed
- 所有专题总览里的“记号”改为默认收起，点标题展开：新增 `Notation` 组件，把记号表和后面讲记号的 Pitfall 一起包起来；交叉引用跳到里面的位置时会自动展开。CFG、LDM、Softmax 都已替换，skill 的页面模板也改成这种写法。相关文件：`src/kb/components/Notation.tsx`、`src/kb/mdx-components.tsx`、`src/styles/kb.css`、`src/topics/*/index.mdx`、`tests/e2e/kb.spec.ts`。

## [2026-10-27] - Added
- Softmax 第 1 步“网络输出的是 logits”加了一张嵌入示意图：输入图片（一张真实的猫照片，`public/images/softmax/cat.jpg`）→ 特征 $h$ → 线性层 $z = Wh + b$ → 5 个类别各一个 logit。数值就是正文例子里的 $z = (2, 1, 0.5, -0.5, -1.5)$，负值标橙，并注明和为 1.5、还不是概率。相关文件：`src/topics/softmax/demos/LogitsFigure.tsx`、`src/topics/softmax/index.mdx`。

## [2026-10-27] - Changed
- 首页大标题改为“Guanlin 的知识库”，删掉标题下的导语和分隔横线，标签筛选上移到标题下方。相关文件：`src/app/HomePage.tsx`、`src/styles/base.css`。

## [2026-10-27] - Changed
- 标签换成彩色圆角标签，去掉前面的“#”。
  - 每个标签固定一种色调，在 `src/topics/taxonomy.ts` 的 `tagTones` 里登记；共八种，配色和纸张、墨色的整体风格一致，浅底上的文字和实心底上的白字对比度都不低于 5。
  - 首页筛选按钮用彩色圆点标出颜色，选中后整个按钮填成该颜色；卡片里和当前筛选相同的标签同步高亮。
  - 专题页头的标签也用同一套颜色。
  - 单元测试会检查每个标签都登记了颜色。
  - 相关文件：`src/app/Tag.tsx`、`src/app/HomePage.tsx`、`src/app/TopicPage.tsx`、`src/styles/base.css`、`src/topics/registry.test.ts`、`tests/e2e/softmax.spec.ts`。

## [2026-10-27] - Changed
- Softmax 专题精简为 5 步：从 logits 到概率 → 温度 → 平移不变与数值稳定 → 接上交叉熵：$p - y$ → 饱和与 $\sqrt{d_k}$。
  - 原来的 Jacobian 一步和交叉熵一步合并：正文只给 $\nabla_z L = p - y$ 的结论；Jacobian 的结果放到第 5 步饱和的开头，因为饱和要用到它。
  - 两处推导移到页末新增的「附录：两个梯度的推导」（A. Jacobian，B. 交叉熵梯度），复习模式下折叠。Jacobian 演示随推导一起移到附录。
  - 删除 log-sum-exp 一节及其对照图、“多余的自由度与 sigmoid”一节、classifier guidance 旁注，以及框架为什么把 softmax 和交叉熵合成一个算子、`log(softmax)` 下溢、`F.cross_entropy` 传 logits 的讨论（属于交叉熵，留给以后的交叉熵专题）。
  - 第 3 步改为三节：平移不变的推导、直接按定义算会怎样（上溢、下溢都得到 nan）、先减最大值。
  - 第 1 步的三个条件改成分点。
  - 温度演示去掉 LSE 读数；易错点从 12 条减为 10 条，自测卡片从 14 张减为 9 张。
  - 相关文件：`src/topics/softmax/`、`tests/e2e/softmax.spec.ts`。
- Softmax 步骤编号变化，CFG 第 3 步检验题和 LDM 第 4 步的链接从 `step-6` 改为 `step-5`。相关文件：`src/topics/cfg/index.mdx`、`src/topics/ldm/index.mdx`。
- skill 的编辑清单补充了：删除旁支、推导进附录、并列条件分点、不为窄屏改写公式；页面结构补充了可选的附录。相关文件：`.claude/skills/learn-topic-page/`。

## [2026-10-27] - Added
- 新专题「Softmax」（`softmax`），6 步：从 logits 到概率 → 温度（为什么叫 soft max）→ 平移不变与数值稳定 → Jacobian → 接上交叉熵：$p - y$ → 饱和与注意力里的 $\sqrt{d_k}$；概率解释（指数族、最大熵）作为第 2 步末尾的旁注。7 个交互演示：可拖动的 $z \to e^{z} \to p$ 三行柱状图（可对比“直接除以总和”）、温度滑块（分布、熵曲线、按分布抽 100 次）、float32 下朴素实现与减最大值的溢出对比、$J = \text{diag}(p) - pp^\top$ 热力图（点格子看代入过程和数值差分）、交叉熵梯度与逐步梯度下降、logit 尺度与饱和（$\|J\|_F$ 对比 $\|p - y\|$）、注意力缩放（不同 $d_k$ 下缩放与不缩放）；另有一张 LSE 与 max、$\sigma$ 与 argmax 的对照图。计算在 `src/topics/softmax/lib/softmax.ts`（24 个单元测试，含数值差分校验）；新增 `tests/e2e/softmax.spec.ts`（13 个测试，含与 CFG 的跨专题链接往返）。对话记录放在 `Softmax/`，已加入发布排除列表。相关文件：`src/topics/softmax/`、`src/styles/demo.css`、`src/styles/tokens.css`（新增 `--c-prob`、`--c-exp`、`--c-grad` 三个角色色，复用已校验的颜色）。
- 知识库分类：领域树（`src/topics/taxonomy.ts`，领域 › 子领域）+ 跨领域标签 + 前置关系。`TopicMeta` 新增 `area`、`prereqs`；首页按领域分组，顶部可按标签筛选（`#/?tag=…`、`#/?area=…`）；专题页头显示面包屑、标签链接、“建议先读”和“被这些专题用到”；首页卡片显示步数和建议先读。summary 支持 `$...$`。决策记录见 `docs/ADR/ADR-003-知识库按领域树加标签和前置关系组织.md`。相关文件：`src/app/HomePage.tsx`、`src/app/TopicPage.tsx`、`src/topics/registry.ts`、`src/styles/base.css`。

## [2026-10-27] - Changed
- CFG、LDM 归入“生成模型 › 扩散模型”，标签去掉领域名，改为跨领域关键词（CFG：条件生成、采样；LDM：图像生成、条件生成、注意力、Stable Diffusion）。CFG 前置 Softmax，LDM 前置 CFG 和 Softmax。
- 跨专题链接：CFG 第 1 步的 temperature 类比、第 3 步检验题里的“softmax 饱和”，以及 LDM 第 4 步 self-attention 的 $\sqrt{d_k}$，都链到 Softmax 对应的步骤。相关文件：`src/topics/cfg/index.mdx`、`src/topics/ldm/index.mdx`。
- e2e 测试里定位首页卡片改为按标题找：卡片里的“建议先读”也会出现其他专题名。相关文件：`tests/e2e/kb.spec.ts`、`tests/e2e/ldm.spec.ts`。
- skill `learn-topic-page` 的“搭骨架”一步补充了 `area`、`tags`、`prereqs` 的填写规则。

## [2026-10-19] - Fixed
- 压缩演示右侧的 latent 叠层图在 $c = 16$ 时向左上超出画布：原来按最前一层定位，层数多时整摞往外偏。改为按整摞的外框居中，层数多于 8 时缩小层间距。相关文件：`src/topics/ldm/demos/CompressionDemo.tsx`。

## [2026-10-19] - Changed
- LDM 第 1 步：删除「为什么不压得更狠」一节（VQGAN + 自回归的对比和 $f$ 的取舍实验），同时删除对应的自测卡片 `why-mild-f`；本步小结表保留。压缩演示只保留 32×32 局部网格，去掉输入分辨率选项和数值表，$f$、$c$ 两组按钮并排，下方只显示下采样次数和压缩率。窄屏下分段按钮内边距缩小，6 个选项能排在一行。相关文件：`src/topics/ldm/index.mdx`、`src/topics/ldm/demos/CompressionDemo.tsx`、`src/styles/demo.css`、`tests/e2e/ldm.spec.ts`。

## [2026-10-19] - Changed
- LDM：没有实质交互的 4 个“交互”框改成正文中的嵌入图。率失真曲线（示意）本来就没有交互；encoder 逐层拆解原来点方块只显示正文已有的文字，改成静态图并标出 `conv_out` 瓶颈；训练与采样流程原来的逐步点击和正文编号列表重复，改成训练、采样两行并列的流程图；展平做注意力原来一次只能看一个层级，改成三个层级并排的对照表。现在保留 10 个交互演示。skill 的演示规范补充了“先判断要不要做成交互”。相关文件：`src/topics/ldm/demos/*Figure.tsx`、`src/topics/ldm/index.mdx`、`.claude/skills/learn-topic-page/references/demo-rules.md`。

## [2026-10-19] - Fixed
- LDM 第 1 步「率失真（rate-distortion）」显示成带星号的原文：CommonMark 规定结尾的 `**` 前是标点、后面紧跟汉字时不算加粗。改为把括号移到加粗外面。两个专题已全部扫描，只有这一处；skill 的 MDX 注意事项补充了这条。相关文件：`src/topics/ldm/index.mdx`。

## [2026-10-19] - Fixed
- 路线图节点、步骤标题、一句话结论（gist）和目录里的公式原来按纯文本显示（如“让 z_T 仍是纯噪声”），现在 `Roadmap`、`Step`、`TopicToc` 都支持 `$...$` 并用 KaTeX 渲染。LDM 和 CFG 中相应的文字改成了公式。相关文件：`src/kb/components/Roadmap.tsx`、`Step.tsx`、`TopicToc.tsx`、`src/topics/ldm/`、`src/topics/cfg/index.mdx`。

## [2026-10-19] - Added
- 新专题「Latent Diffusion Model」（`ldm`），6 步：为什么在 latent 里扩散 → autoencoder → 缩放系数 → latent 上的训练与采样 → 条件生成 → 到 DiT。14 个交互演示：压缩计算器、率失真示意、encoder 逐层拆解、重建对比（原图 / SD VAE / ft-MSE / FLUX VAE，可拖分隔线、点选放大）、latent 直方图与缩放、`std(z₀)` 对方差和 SNR 的影响、缩放与不缩放的前向加噪对比、训练与采样流程、SD 1.5 采样轨迹、普通 / 1×1 / depthwise 卷积对比、展平做注意力的规模与参数量、逐词 cross-attention 图、inpainting 三种做法对比、patchify。页面上的图都是真实模型的输出：VAE 重建、加噪后解码、采样过程中的 $\hat z_0$、cross-attention 图、inpainting 结果、两个 decoder 解码同一 latent。计算逻辑在 `src/topics/ldm/lib/ldm.ts`（15 个单元测试），实测数值在 `lib/measured.json`；新增 `tests/e2e/ldm.spec.ts`（12 个测试，含跨专题链接往返）。相关文件：`src/topics/ldm/`、`public/images/ldm/`、`src/topics/registry.ts`。
- 共用组件：`Seg` 分段按钮；`Demo` 新增 `schematic`（“示意”角标）和 `note`（底部说明）；图片条样式 `.kb-strip` + 左上角标签 `.kb-tag`；`.kb-svg-scroll` 让宽 SVG 在手机上于演示框内横向滚动。样式参考了 OpenWAM 交互页。相关文件：`src/kb/components/Seg.tsx`、`src/kb/components/Demo.tsx`、`src/styles/demo.css`。

## [2026-10-19] - Changed
- `Roadmap` 新增 `legend` 参数覆盖图例文字，图例只列出实际用到的节点类型（还清了“标签为 CFG 写死”的技术债）。相关文件：`src/kb/components/Roadmap.tsx`。
- `tsconfig.json` 开启 `resolveJsonModule`，演示可以直接 import 实测数据。
- 首页闪卡计数的 e2e 测试改为只看 CFG 卡片（现在首页有两个专题）。
- LDM 对话记录放在 `LDM/`，加入发布排除列表。

## [2026-10-15] - Added
- 跨专题链接：`<Ref topic="<slug>" to="<锚点或 step-N>">` 打开目标专题并定位（目标在折叠的讲解块里会自动展开）；右下角出现「↩ 回到《原专题》」，点击后回到原专题的原滚动位置。外链带 ↗ 标记。支持深链接 `#/t/<slug>?at=<锚点>`，`?at` 和 `?y` 处理完后会从地址栏清掉。新增 2 个 e2e 测试（深链接定位、位置恢复）；完整的跨专题往返用一个临时专题验证过，验证后已删除。规则写进 skill 和 PROJECT_OVERVIEW：锚点 id 发布后不改名，加了跨专题链接要补测试。相关文件：`src/kb/jump.tsx`、`src/app/TopicPage.tsx`、`src/styles/kb.css`、`tests/e2e/kb.spec.ts`。

## [2026-10-15] - Fixed
- 从一个专题切换到另一个专题时页面会一直停在旧专题：React Router v7 的导航在 transition 里进行，挂起的渲染会被丢弃，而 `TopicPage` 在渲染时用 `useMemo` 现场创建 lazy 组件，每次重试都是新组件，永远加载不完。改为按专题在模块级缓存 lazy 组件。只有一个专题时不会触发，验证跨专题链接时发现。相关文件：`src/app/TopicPage.tsx`。

## [2026-10-15] - Changed
- 行内公式里的 `a/b` 统一改为 `\frac{a}{b}`：正文 16 处，磁铁演示 1 处。skill 自查清单补充了这一条。相关文件：`src/topics/cfg/index.mdx`、`src/topics/cfg/demos/MagnetDemo.tsx`。

## [2026-10-15] - Changed
- 总览中介绍推导链的那段话改得更短、更口语，按“目标分布 → 改分布就是改噪声预测 → 借分类器 → 省掉分类器”逐步推进。skill 自查清单补充了总览段落的写法要求。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-15] - Removed
- 不再记录图片是怎么来的：删除 `public/images/cfg/SOURCES.md` 和 DiT 对比图的生成脚本，并删掉 README、PROJECT_OVERVIEW、组件注释和 CHANGELOG 里关于图片来源、生成方式与计算资源的描述。规则同时写进 skill：以后的生成脚本不放进仓库，项目文件、提交说明和页面里都不写图片来源与计算资源信息。

## [2026-10-15] - Changed
- 第 1 步：「条件生成的基本做法」末尾写出普通条件生成的采样分布，并用贝叶斯公式拆成 $p(x \mid y) \propto p(x)\,p(y \mid x)$，说明两个因子的含义；要点框开头先给出普通做法，再说锐化是“给第二个因子加指数 $s$”；「我们真正想要的」里引出锐化公式时也改为从 $p(x)\,p(y \mid x)$ 出发，并注明 $s = 1$ 时退回普通条件生成。这样锐化公式不会突然出现。相关文件：`src/topics/cfg/index.mdx`。
- skill 自查清单新增一条：引入“改造后”的公式之前，先写出它的基线形式，再说明改了哪一部分。

## [2026-10-14] - Added
- 项目 skill `learn-topic-page`（`.claude/skills/learn-topic-page/`）：把学习对话记录做成与 CFG 同等水准的专题页。`SKILL.md` 写流程和页面结构，`references/` 下分别是组件与 MDX 注意事项、演示规范、交付前编辑自查清单（来自 CFG 的历次反馈）、GPU 生成真实样本的规则；`assets/review-shots.spec.ts` 是截图自查模板，会在三种宽度下截图，并检查 KaTeX 错误、溢出、NaN 和残留的 Unicode 数学符号。
- 发布排除：`scripts/publish-exclude.txt` 新增 `.claude/`（本地工具配置，不对外公开）和 `*学习对话记录.md`（以后新专题的原始记录会自动被排除）。已用 rsync 演练确认。

## [2026-10-14] - Changed
- 旁注改为宽屏边栏：视口 ≥ 1380px 时，页面网格增加一个 16rem 的右栏，`.kb-aside` 浮动到右栏（Tufte 式 sidenote），纵向和它在源码中的位置对齐；更窄的屏幕仍按行内旁注显示。第 1 步「每个值都变小了…」改回主线小节，因为它有 3 个公式和一张表，而且锐化 demo 的 A/B 例子就出自这里。「为什么需要一串噪声水平」挪到“什么是 score”列表中 Langevin 那条之后，「期望的下标能不能省？」挪到事实 2 推导的结论句之后。相关文件：`src/styles/kb.css`、`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 第 3 步「每一步采样做什么」：删除 classifier guidance 的 PyTorch 代码块及其后的说明段，改为一句衔接：两个模型各训各的，采样时都不更新，代价是每步多一次分类器前向和对输入求梯度。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Added
- 讲解里的小节分成主线和旁注两级。主线 `###` 由 CSS 计数器自动编号为“步号.节号”（如 3.1），编号用强调色。新增 `Aside` 组件（`src/kb/components/Aside.tsx`），把 7 个顺带一提的小节改成浅色、小一号、带左侧细线和「旁注」标签的块，不参与编号：第 1 步「每个值都变小了…」、第 2 步「期望的下标能不能省？」「为什么需要一串噪声水平」、第 5 步「为什么一个网络能同时做好两件事」「p_uncond 怎么取」、第 6 步「常见约定」、第 7 步「为什么文本条件要更大的 s」。相关文件：`src/kb/components/{Aside,Step}.tsx`、`src/kb/mdx-components.tsx`、`src/styles/kb.css`、`src/topics/cfg/index.mdx`、`PROJECT_OVERVIEW.md`。

## [2026-10-14] - Changed
- 第 6 步「一次前向算两个预测」：删除和下方演示重复的代码块，改为一句说明加一个跳到「采样时每一步做什么」演示的链接。演示里的代码加了 Python 语法高亮：新增 `src/kb/highlightPython.tsx`，逐行着色，配色和正文 Shiki 的 github-light 一致，附 3 个单元测试。之所以不用 Shiki，是因为演示需要逐行高亮当前步骤，每行必须是独立的元素。注释精简并统一对齐，桌面宽度下不再需要横向滚动。相关文件：`src/topics/cfg/index.mdx`、`src/topics/cfg/demos/SamplingLoopDemo.tsx`、`src/kb/highlightPython.tsx`、`src/styles/demo.css`。

## [2026-10-14] - Added
- 页内交叉引用与返回按钮（`src/kb/jump.tsx`）：`<Anchor id>` 标记目标，`<Ref to>` 是正文里的可点链接（虚线下划线）。点击后平滑滚动到目标，并短暂高亮目标段落；如果目标是“引导句 + 公式”，两者一起高亮。同时记下跳转前的位置，右下角出现「↩ 回到刚才读的位置」按钮，连续跳转时可以逐级返回，× 可以关闭。复习模式下目标在折叠的讲解块里时会自动展开：`Detail` 折叠时改为隐藏内容而不是卸载，并监听 `kb:reveal` 事件。CFG 页加了 8 个锚点（第 1 步要点、第 2 步换算关系、事实 1/2、第 3 步贝叶斯公式/目标式/三个缺点、第 4 步 CFG 公式）和 13 处引用，包括第 4 步「第 3 步的贝叶斯公式」。新增 2 个 e2e 测试。相关文件：`src/kb/jump.tsx`、`src/kb/components/Detail.tsx`、`src/kb/mdx-components.tsx`、`src/app/TopicPage.tsx`、`src/styles/kb.css`、`src/topics/cfg/index.mdx`、`tests/e2e/kb.spec.ts`。

## [2026-10-14] - Changed
- 第 3 步收尾重排为：流程图 → Pitfall → Quiz → 三个缺点 → 引向第 4 步的过渡句，让过渡句成为这一步的最后一句。梯度强度曲线（一维双类玩具模型）移进 Quiz 的参考答案里，答案中的“上面的曲线”改为“下面的曲线”；原来“加重了缺点 2”的说法，因为缺点现在排在后面，改为“和下面要讲的缺点 2 有关”。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 易错点删去“乘 $-\sqrt{1-\bar\alpha_t}$ 是因为只关心方向”一条（对应的正文段落已经删除），其余条目重新编号，现共 14 条。第 3 步讲缺点前加了过渡：第一项由扩散模型给出，第二项依赖额外的分类器，由此引出三个缺点；结尾自然引到第 4 步，并点明 classifier-free 这个名字的由来。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 第 3 步：小节标题「翻译回噪声预测：单位换算」简化为「翻译回噪声预测」。“反向传播”这个说法容易被理解成训练，于是在正文、步骤列表、CG 与 CFG 对比表、第 4 步对比段落和流程图里，统一改为“对输入 $x_t$ 求梯度 / 用自动微分求对输入的导数”；第一次出现时注明整个过程不涉及训练，分类器参数不动。相关文件：`src/topics/cfg/index.mdx`、`src/topics/cfg/demos/CGPipeline.tsx`。

## [2026-10-14] - Changed
- 第 3 步「翻译回噪声预测」：删除“乘系数不是只关心方向……”整段；$\hat\epsilon$ 的代入展开用 `aligned` 拆成三行（定义 → 代入 → 结果），桌面和手机上都不再挤在一行。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 术语：把学习对话里临时用的比喻“词典”统一改为 **score 与噪声的换算关系**（简称换算关系）。第 2 步要点框下方第一次出现时注明：文献里一般说成噪声预测与 score 等价（ε-prediction 是 score 的一种参数化）。第 3 步公式的标注改为“由 ε_θ 换算”和“由分类器给出”；第 2 步小测验里补写了换算式本身。共替换 9 处，涉及 gist、Pitfall、正文、速查表、易错点和闪卡。相关文件：`src/topics/cfg/index.mdx`、`src/topics/cfg/lib/gmm2d.ts`（注释）。

## [2026-10-14] - Changed
- 第 3 步讲解重新组织，删除「$p_t$ 的下标 $t$ 起什么作用」一节。现在的顺序是：目标（两项）→ 第二项其实是一个分类器（输入是带噪的 $x_t$）→ 为什么不能用现成的分类器（吸收了原来关于 $p_t(y \mid x_t)$ 随 $t$ 变化的要点）→ 用 $p_\phi$ 近似第二项 → 单位换算。原来只写“按词典换算”“就得到要点框里的公式”的地方，改为把词典公式、合起来的 $\hat s$、完整的代入展开和最终的 $\hat\epsilon$ 都直接写出来；「每一步采样做什么」第 3 条也写出了组合公式，读者不用再往回翻。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 第 2 步：删除「这对 CFG 意味着什么」一节。磁铁演示移到「直觉：每个来源都在拉，按可能性加权」之后，并改用事实 2 推导里的记号：$x_t = \sqrt{\bar\alpha_t}x_0 + \sqrt{1-\bar\alpha_t}\epsilon$，噪声 $\epsilon = (x_t - \sqrt{\bar\alpha_t}x_0)/\sqrt{1-\bar\alpha_t}$，拉力 $\nabla_{x_t}\log q(x_t \mid x_0) = -\epsilon/\sqrt{1-\bar\alpha_t}$。控制量由 σ 改为噪声水平 $t$（cosine schedule），磁铁画在加噪后的中心 $\sqrt{\bar\alpha_t}x_0$，箭头统一乘以 $1-\bar\alpha_t$。正文中的示例数值同步更新。相关文件：`src/topics/cfg/lib/magnet2d.ts`、`src/topics/cfg/demos/MagnetDemo.tsx`、`src/topics/cfg/index.mdx`、`tests/e2e/kb.spec.ts`。

## [2026-10-14] - Changed
- 所有交互演示和图表里的公式统一用 KaTeX 渲染：标题、说明、滑块标签、读数、预设按钮、表格，以及 SVG 内的标注（通过 `SvgTex`）。新增 `TexText`，可以把字符串里 `$...$` 包起来的部分渲染成公式，`Demo` 的 title/hint 和 `Slider` 的 label 会自动使用它。标题里带公式的 Demo 用新的 `label` 属性给出可读的无障碍名称；只含公式的按钮补了 `aria-label`。`SvgTex` 默认用无衬线字体，新增 `size` 参数。删除已不再使用的 SVG 下标组件 `Sub`。相关文件：`src/kb/components/{Tex,Demo,Slider,SvgSub}.tsx`、`src/topics/cfg/demos/*.tsx`。

## [2026-10-14] - Changed
- 第 2 步「score 是所有来源“拉力”的加权平均」演示从一维两点改成二维 7 点（三簇）。xₜ 可以在图上拖动、点击或用方向键移动，背景是加噪密度 pₜ。所有箭头都乘了 σ²，所以每条拉力正好指到来源点，score 指向加权重心 E[x₀|xₜ]。演示里的公式改用 KaTeX 渲染，正文里的示例数值也同步更新。新增 `lib/magnet2d.ts`（4 个单元测试）；一维的 `lib/mixture1d.ts` 保留，用来支撑自测卡片里的一维心算题。相关文件：`src/topics/cfg/demos/MagnetDemo.tsx`、`src/topics/cfg/lib/magnet2d.ts`、`src/topics/cfg/index.mdx`、`src/styles/demo.css`、`tests/e2e/kb.spec.ts`。

## [2026-10-14] - Fixed
- 锐化 demo 的纵轴原来随当前曲线的峰高自动缩放，s 增大时 s = 1 的虚线看起来也在变矮。改为固定在 s = 10 的峰高，虚线不再变化。相关文件：`src/topics/cfg/demos/SharpenDemo.tsx`、`tests/e2e/kb.spec.ts`。

## [2026-10-14] - Changed
- 第 7 步的两张 DiT 论文样例图换成真实生成的 guidance scale 对比网格：DiT-XL/2-256 官方权重，类别 207 金毛，4 个固定种子 × s = 1 / 1.5 / 4 / 10，DDIM 50 步（eta=0）。新组件 `ScaleGrid` 把列标题和行说明做成 HTML，深色主题和手机端都能正常显示。相关文件：`src/topics/cfg/demos/ScaleGrid.tsx`、`src/styles/kb.css`、`src/topics/cfg/index.mdx`、`public/images/cfg/dit-scale/`；删除 `dit-samples-0/1.jpg`。

## [2026-10-14] - Changed
- 第 1 步的三张金毛示例图移到「真实分布本身就很“宽”」这一段后面，图片紧跟着对应的论点（现在位于讲解块内，复习模式下随讲解一起收起），并去掉这三张图的来源标注。相关文件：`src/topics/cfg/index.mdx`。

## [2026-10-14] - Changed
- 目录的「已读 x / y」改为只记本次访问，不再存入 localStorage，每次打开或刷新都从头算。原因：滚动经过就算已读，存久了总是满格，不再提供信息；长期学习记录交给闪卡的「已掌握」。首页主题卡片改为显示「已掌握 n 张闪卡」（n 为 0 时不显示）。相关文件：`src/kb/components/TopicToc.tsx`、`src/app/HomePage.tsx`、`src/app/TopicPage.tsx`、`tests/e2e/kb.spec.ts`。

## [2026-10-14] - Added
- GitHub Pages 部署：公开仓库 BasaErmi/learn-kb + Actions 工作流，`npm run publish` 一键同步发布（排除对话记录）。相关文件：`.github/workflows/deploy.yml`、`scripts/publish.sh`、`README.md`。

## [2026-10-14] - Changed
- 第 1 步的「非典型」「低质量」金毛示例由占位框换成真实图片，「典型」示例换成无水印的全身照；修复图片行被误设为 16:7 比例的问题。相关文件：`src/topics/cfg/index.mdx`、`public/images/cfg/`。

## [2026-10-14] - Added
- **CFG 学习页**（`src/topics/cfg/`）：包括第 1～7 步讲解、公式速查、15 条易错点、19 张自测卡片、7 道检验题。
  - 学习过程中的疑问都融入了讲解和复习区，没有单独成节。
  - 11 个可视化：锐化分布、前向加噪（真实照片）、磁铁 score、score 向量场、classifier guidance 流程、分类器梯度强度（玩具模型真实计算）、CFG 外推、label dropout、采样循环、二维真实 CFG 采样、指标趋势（示意）。
- **数值计算库**（`src/topics/cfg/lib/`，37 个单元测试）：用于驱动上面的演示。
- **知识库共用组件**（`src/kb/`）：Step、KeyPoint、Detail、Pitfall、Quiz、Derivation、Figure、Demo、Slider、Tex、SvgSub、Flashcards、Roadmap、TopicToc、ReviewToggle。
- **页面功能**：学习 / 复习两种模式、阅读进度、自测"已掌握"记录（都存在 localStorage）。
- **本地图片**（`public/images/cfg/`）：DiT 样例、金毛、萨摩耶。
- **端到端测试**（`tests/e2e/kb.spec.ts`）：共 12 项。

## [2026-10-14] - Changed
- KaTeX 固定为 0.16.47，与 rehype-katex 内置的版本一致。版本不一致会导致所有下标渲染错位。
- 图表角色色改为经 dataviz 校验通过的一组颜色：有条件 #2468b8、引导结果 #d9582a、无条件 #159a6b。

## [2026-10-14] - Added
- 搭建知识库脚手架（Vite + React + MDX + KaTeX + Vitest + Playwright）。影响范围：整个项目。相关文件：package.json、vite.config.ts、tsconfig.json。
