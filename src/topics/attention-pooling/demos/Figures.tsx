import { Arrow, Box, C, DiagramFigure, T, useArrows } from '@/kb/components/Diagram'

const IN = C.idm, Q = C.z, OUT = C.fdm, MLP = C.act

/** 带色边的小圆角块，里面一行字（可写公式） */
function Pill({ x, y, w, h = 26, color, label, size = 11, dashed }: { x: number; y: number; w: number; h?: number; color: string; label: string; size?: number; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={`color-mix(in srgb, ${color} 16%, var(--card))`} stroke={color} strokeWidth={1.3} strokeDasharray={dashed ? '4 3' : undefined} />
      <T x={x + w / 2} y={y + h / 2} w={w + 20} size={size} weight={600}>{label}</T>
    </g>
  )
}

const KEY = [2, 4] // 示意里“有用”的两个 token
const WEIGHTS = {
  mean: [1, 1, 1, 1, 1, 1, 1, 1].map((v) => v / 8),
  max: [0, 0, 0, 0, 1, 0, 0, 0],
  attn: [0.04, 0.05, 0.33, 0.05, 0.37, 0.06, 0.05, 0.05],
}

/** 第 1 步：三种池化给 N 个 token 的权重（示意） */
export function PoolCompareFigure() {
  const panels: [keyof typeof WEIGHTS, string, string][] = [
    ['mean', 'Mean pooling', '等权，关键信号被稀释'],
    ['max', 'Max pooling', '硬选择，其余全丢'],
    ['attn', 'Attention pooling', '软选择，权重由数据决定'],
  ]
  const s = 16, gap = 4, base = 168, scale = 100
  return (
    <DiagramFigure
      w={630}
      h={214}
      schematic
      label="mean、max、attention 三种池化分给各 token 的权重"
      caption="8 个输入 token，深色的两个携带有用的信号。Mean pooling 给每个 token 相同的权重 $1/8$，有用信号被其余 6 个稀释；max pooling 只保留一个（实际是逐维取最大，这里简化成硬选择），其余全丢，梯度也只流向被选中的元素；attention pooling 的权重 $\alpha_i$ 由 query 和数据决定，大部分落在有用的 token 上，其余也保留一点。"
    >
      {panels.map(([k, name, note], p) => {
        const x0 = p * 214
        return (
          <g key={k}>
            <T x={x0 + 78} y={8} w={200} size={12} weight={600}>{name}</T>
            {WEIGHTS[k].map((wv, i) => {
              const x = x0 + i * (s + gap)
              const key = KEY.includes(i)
              return (
                <g key={i}>
                  <rect x={x} y={28} width={s} height={s} rx={2} fill={key ? IN : `color-mix(in srgb, ${IN} 18%, var(--card))`} stroke={IN} strokeWidth={1} />
                  <rect x={x} y={base - wv * scale} width={s} height={wv * scale} fill={`color-mix(in srgb, ${Q} ${key ? 75 : 40}%, var(--card))`} />
                </g>
              )
            })}
            <line x1={x0 - 2} x2={x0 + 8 * (s + gap) - 2} y1={base} y2={base} stroke="var(--ink-3)" />
            <T x={x0 + 78} y={56} w={200} size={9.5} color={C.ink3}>{'下面是权重 $\\alpha_i$'}</T>
            <T x={x0 + 78} y={base + 16} w={210} size={10.5} color={C.ink2}>{note}</T>
          </g>
        )
      })}
    </DiagramFigure>
  )
}

/** 第 1 步：单头 attention pooling 的计算流程 */
export function AttnPoolFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)', q: 'var(--c-latent)', o: 'var(--c-fdm)' })
  const rows = ['$x_1$', '$x_2$', '$\\vdots$', '$x_N$']
  return (
    <DiagramFigure
      w={640}
      h={230}
      label="attention pooling：可学习 query 和每个输入的 key 打分，softmax 成权重，再对 value 加权平均"
      caption="每个输入 $x_i$ 经 $W_K$、$W_V$ 得到 $k_i$ 和 $v_i$。query $q$ 是模型参数，不依赖输入，对所有样本共享；它和每个 $k_i$ 做缩放点积得到分数 $s_i$，softmax 后成为权重 $\alpha_i$（非负、和为 1），最后对 $v_i$ 加权求和得到一个向量 $z$。"
    >
      {defs}
      {rows.map((r, i) => <Pill key={i} x={0} y={40 + i * 40} w={50} color={IN} label={r} />)}
      <T x={25} y={20} w={80} size={10.5} color={C.ink3}>N 个输入</T>
      <Box x={86} y={46} w={70} h={50} color={IN} title="$W_K$" sub="$k_i$" titleSize={12} subSize={11} />
      <Box x={86} y={126} w={70} h={50} color={IN} title="$W_V$" sub="$v_i$" titleSize={12} subSize={11} />
      <Arrow d="M53,100 H70 V71 H83" color={C.ink3} marker={end('g')} />
      <Arrow d="M53,100 H70 V151 H83" color={C.ink3} marker={end('g')} />
      {/* query */}
      <Pill x={196} y={0} w={130} color={Q} label="query $q$（可学习参数）" size={10.5} />
      <Arrow d="M261,29 V43" color={Q} marker={end('q')} />
      <Box x={196} y={46} w={130} h={50} color={Q} title="$s_i = q^\top k_i / \sqrt{d}$" sub="打分" titleSize={11} subSize={9.5} tint={14} />
      <Arrow d="M159,71 H193" color={C.ink3} marker={end('g')} />
      <Arrow d="M329,71 H361" color={C.ink3} marker={end('g')} />
      <Box x={364} y={46} w={84} h={50} color={Q} title="softmax" sub="$\alpha_i$" titleSize={11.5} subSize={11} tint={14} />
      {/* α 的小柱 */}
      {[0.08, 0.5, 0.12, 0.3].map((v, i) => (
        <rect key={i} x={470 + i * 14} y={90 - v * 60} width={10} height={v * 60} fill={`color-mix(in srgb, ${Q} 60%, var(--card))`} />
      ))}
      <Arrow d="M451,71 H466" color={C.ink3} marker={end('g')} />
      <T x={496} y={104} w={80} size={10} color={C.ink3}>{'$\\alpha_i \\ge 0,\\ \\sum \\alpha_i = 1$'}</T>
      {/* 加权求和 */}
      <Box x={364} y={126} w={150} h={50} color={OUT} title="$z = \sum_i \alpha_i v_i$" sub="加权平均" titleSize={12} subSize={9.5} />
      <Arrow d="M159,151 H361" color={C.ink3} marker={end('g')} />
      <Arrow d="M497,112 V123" color={Q} marker={end('q')} />
      <Arrow d="M517,151 H563" color={OUT} marker={end('o')} width={2} />
      <Pill x={566} y={138} w={64} color={OUT} label="$z \in \mathbb{R}^d$" size={10.5} />
      <T x={300} y={210} w={600} size={10.5} color={C.ink3}>与 query 匹配的输入拿到大权重；softmax 平时接近 mean，尖时接近硬选择；对输入顺序置换不变</T>
    </DiagramFigure>
  )
}

const HEADS: { name: string; a: number[] }[] = [
  { name: '头 1', a: [0.06, 0.62, 0.1, 0.12, 0.1] },
  { name: '头 2', a: [0.08, 0.06, 0.1, 0.14, 0.62] },
  { name: '头 h', a: [0.3, 0.05, 0.4, 0.05, 0.2] },
]

/** 第 2 步：MAP head 的结构：每个头一行，各有自己的 W_Q、W_K、W_V，各自打分加权，拼接后经 W_O，再接 LN + MLP 残差 */
export function MapHeadFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)', q: 'var(--c-latent)', o: 'var(--c-fdm)', v: 'var(--c-idm)' })
  const lanes = [104, 194, 300] // 三个头的中心 y
  const sub = (j: number) => (j === 2 ? 'h' : String(j + 1))
  const up = (y: number) => y - 17, dn = (y: number) => y + 17 // 每行的上下两条：query 一条，输入一条
  const ln = { x: 64, w: 30 } // LayerNorm
  const qc = { x: 128, w: 30 } // 每个头的 q
  const wq = { x: 186, w: 72 } // 每个头的 W_Q
  const kv = { x: 128, w: 130 } // 每个头的 W_K、W_V
  const hd = { x: 290, w: 176 } // 每个头的打分与加权
  const oc = { x: 494, w: 48 } // 每个头的输出
  const cat = { x: 568, w: 36 }
  const wo = { x: 630, w: 44 }
  const zx = 698, zy = lanes[1] // z'
  const py = 410 // 后半段所在的 y
  const tokY = (i: number) => 132 + i * 34
  return (
    <DiagramFigure
      w={776}
      h={434}
      label="MAP head 的详细结构：每个头有自己的一组 W_Q、W_K、W_V，各自打分、softmax、加权求和，拼接后经 W_O 得到 z'，再接 LN 和 MLP 残差"
      caption="上半部分是多头 cross-attention，每个头占一行。可学习的 query $q$ 只有一个（$1 \times D$），每个头都用它，但每个头有自己的一组投影矩阵 $W_Q^{(j)}, W_K^{(j)}, W_V^{(j)}$（形状 $D \times D/h$），把 $q$ 和 LayerNorm 后的输入投影到自己的子空间，再独立打分、softmax、对 value 加权求和；所以每个头也有自己的一组权重 $\alpha$（图里三个头分别盯着不同的 token）。实现里通常把 $h$ 组矩阵并排拼成一个 $D \times D$ 的大矩阵，一次投影后再按头切开，两种写法完全等价。$h$ 个头的输出拼接后经 $W_O$ 得到一个 $D$ 维向量 $z'$。下半部分是 LN + MLP，以残差方式加回 $z'$，得到最终的 $z$。用 $M$ 个 query 时，每个 query 都走一遍这个流程，输出 $M$ 个向量。"
    >
      {defs}
      <T x={0} y={8} align="start" size={10} w={760} color={C.ink3}>{'头 $j$ 用自己的一组矩阵：$q_j = W_Q^{(j)} q$，$k_{ij} = W_K^{(j)} x_i$，$v_{ij} = W_V^{(j)} x_i$；$q$ 是同一个可学习参数（$1 \\times D$）'}</T>

      {/* 输入 token 与 LN */}
      <T x={19} y={104} w={90} size={10.5} color={C.ink3}>{'$X$：$N \\times D$'}</T>
      {['$x_1$', '$x_2$', '$x_3$', '$\\vdots$', '$x_N$'].map((l, i) => <Pill key={i} x={0} y={tokY(i) - 12} w={38} h={24} color={IN} label={l} size={10.5} />)}
      <Arrow d={`M40,${tokY(2)} H${ln.x - 6}`} color={C.ink3} marker={end('g')} />
      <Box x={ln.x} y={up(lanes[0]) - 14} w={ln.w} h={dn(lanes[2]) - up(lanes[0]) + 28} color={C.ink3} title="LN" titleSize={11} />

      {/* 三个头：每行上面一条走 query，下面一条走输入 */}
      {lanes.map((y, j) => (
        <g key={j}>
          {/* query：q → W_Q → 头 */}
          <Pill x={qc.x} y={up(y) - 12} w={qc.w} h={24} color={Q} label="$q$" size={11} />
          <Arrow d={`M${qc.x + qc.w + 1},${up(y)} H${wq.x - 6}`} color={Q} marker={end('q')} />
          <Box x={wq.x} y={up(y) - 13} w={wq.w} h={26} color={Q} title={`$W_Q^{(${sub(j)})}$`} titleSize={10.5} tint={14} />
          <Arrow d={`M${wq.x + wq.w + 1},${up(y)} H${hd.x - 6}`} color={Q} marker={end('q')} />
          {/* 输入：LN → W_K、W_V → 头 */}
          <Arrow d={`M${ln.x + ln.w + 1},${dn(y)} H${kv.x - 6}`} color={C.ink3} marker={end('g')} />
          <Box x={kv.x} y={dn(y) - 13} w={kv.w} h={26} color={IN} title={`$W_K^{(${sub(j)})}, W_V^{(${sub(j)})}$`} titleSize={10.5} />
          <Arrow d={`M${kv.x + kv.w + 1},${dn(y)} H${hd.x - 6}`} color={IN} marker={end('v')} />
          {/* 这个头的打分与加权 */}
          <rect x={hd.x} y={y - 34} width={hd.w} height={68} rx={7} fill={`color-mix(in srgb, ${Q} 6%, var(--card))`} stroke={Q} strokeWidth={1} strokeDasharray={j === 2 ? '4 3' : undefined} />
          <T x={hd.x + 8} y={y - 21} align="start" size={10.5} weight={600} w={60} color={Q}>{`头 ${sub(j)}`}</T>
          <T x={hd.x + 8} y={y + 1} align="start" size={10} w={96} color={C.ink2}>{`$q_${sub(j)}^\\top k_{i${sub(j)}}$ 打分`}</T>
          <T x={hd.x + 8} y={y + 19} align="start" size={9} w={96} color={C.ink3}>→ softmax，加权 v</T>
          <T x={hd.x + 136} y={y - 21} w={80} size={9.5} color={C.ink3}>{`$\\alpha_{i${sub(j)}}$`}</T>
          {HEADS[j].a.map((v, i) => (
            <rect key={i} x={hd.x + 106 + i * 13} y={y + 24 - v * 40} width={9} height={v * 40} fill={`color-mix(in srgb, ${Q} ${v > 0.3 ? 80 : 40}%, var(--card))`} />
          ))}
          <line x1={hd.x + 104} x2={hd.x + 172} y1={y + 24} y2={y + 24} stroke="var(--ink-3)" strokeWidth={0.8} />
          {/* 输出 */}
          <Arrow d={`M${hd.x + hd.w + 1},${y} H${oc.x - 6}`} color={C.ink3} marker={end('g')} />
          <Pill x={oc.x} y={y - 12} w={oc.w} h={24} color={OUT} label={`$o_${sub(j)}$`} size={10.5} />
          <Arrow d={`M${oc.x + oc.w + 1},${y} H${cat.x - 6}`} color={C.ink3} marker={end('g')} />
        </g>
      ))}
      <T x={hd.x + hd.w / 2} y={247} w={60} size={12} color={C.ink3}>{'$\\vdots$'}</T>
      <T x={oc.x + oc.w / 2} y={lanes[0] - 46} w={130} size={9.5} color={C.ink3}>{'$o_j = \\sum_i \\alpha_{ij} v_{ij}$'}</T>

      {/* 拼接 + W_O */}
      <Box x={cat.x} y={lanes[0] - 30} w={cat.w} h={lanes[2] - lanes[0] + 60} color={C.ink3} title="拼接" titleSize={11} />
      <Arrow d={`M${cat.x + cat.w + 1},${zy} H${wo.x - 6}`} color={C.ink3} marker={end('g')} />
      <Box x={wo.x} y={zy - 20} w={wo.w} h={40} color={C.ink3} title="$W_O$" titleSize={12} />
      <Arrow d={`M${wo.x + wo.w + 1},${zy} H${zx - 6}`} color={C.ink3} marker={end('g')} />
      <Pill x={zx} y={zy - 13} w={76} color={OUT} label="$z'$：$1 \times D$" size={10} />

      {/* 后半段：LN + MLP + 残差 */}
      <line x1={0} x2={776} y1={348} y2={348} stroke="var(--rule)" />
      <T x={0} y={py} align="start" size={10.5} weight={600} w={140} color={C.ink2}>后半段</T>
      <T x={0} y={py + 18} align="start" size={9.5} w={140} color={C.ink3}>LN + MLP 残差</T>
      <Arrow d={`M${zx + 38},${zy + 15} V362 H150 V${py} H174`} color={C.ink3} marker={end('g')} />
      <Box x={180} y={py - 18} w={60} h={36} color={C.ink3} title="LN" titleSize={11.5} />
      <Arrow d={`M241,${py} H274`} color={C.ink3} marker={end('g')} />
      <Box x={280} y={py - 18} w={110} h={36} color={MLP} title="MLP" sub="扩展比 4" titleSize={11.5} subSize={9} />
      <Arrow d={`M391,${py} H541`} color={C.ink3} marker={end('g')} />
      <circle cx={558} cy={py} r={11} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.3} />
      <T x={558} y={py} w={20} size={14}>+</T>
      <Arrow d={`M558,362 V${py - 17}`} color={C.ink3} marker={end('g')} dashed />
      <T x={566} y={380} align="start" size={9.5} w={140} color={C.ink3}>{"残差：直接加回 $z'$"}</T>
      <Arrow d={`M570,${py} H595`} color={OUT} marker={end('o')} width={2} />
      <Pill x={601} y={py - 13} w={100} color={OUT} label="$z$：$1 \times D$" size={10.5} />
    </DiagramFigure>
  )
}

/** 第 3 步：四种常见接法 */
export function UsageFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)' })
  const rows: { name: string; a: string; aFrozen?: boolean; b: string; c: string }[] = [
    { name: '全局表示', a: 'Backbone', b: 'MAP head，1 个 query', c: '分类头 / 对比投影' },
    { name: '冻结评估', a: 'Backbone（冻结）', aFrozen: true, b: 'attentive probe', c: '线性分类器' },
    { name: 'Token 压缩', a: '视觉编码器', b: '$M$ 个 query，2–6 层', c: '投影 → LLM（$M$ 个 token）' },
    { name: 'Policy 读出', a: '观测编码', b: 'readout / action query', c: 'action head' },
  ]
  const rh = 54
  return (
    <DiagramFigure
      w={640}
      h={4 * rh + 6}
      label="attention pooling 的四种常见接法"
      caption="都是“编码器 → attention pooling → 下游头”，区别在 query 的个数和用途。要一个全局向量就用 1 个 query；backbone 冻结时同样的结构叫 attentive probe；要降 token 数就用 $M$ 个 query；机器人 policy 里用 readout token、action query 或任务条件 query，只读出和决策相关的部分。"
    >
      {defs}
      {rows.map((r, i) => {
        const y = 6 + i * rh
        return (
          <g key={r.name}>
            <T x={0} y={y + 20} align="start" size={12} weight={600} w={90}>{r.name}</T>
            <Box x={94} y={y} w={140} h={40} color={IN} title={r.a} titleSize={11} frozen={r.aFrozen} />
            <Arrow d={`M237,${y + 20} H263`} color={C.ink3} marker={end('g')} />
            <Box x={266} y={y} w={170} h={40} color={Q} title={r.b} titleSize={11} tint={14} />
            <Arrow d={`M439,${y + 20} H465`} color={C.ink3} marker={end('g')} />
            <Box x={468} y={y} w={170} h={40} color={OUT} title={r.c} titleSize={11} />
          </g>
        )
      })}
    </DiagramFigure>
  )
}

/** 第 3 步：policy 读出的三种形态 */
export function PolicyReadoutFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)', q: 'var(--c-latent)', a: 'var(--accent)' })
  const pw = 200
  return (
    <DiagramFigure
      w={640}
      h={214}
      label="机器人 policy 里的三种读出方式：readout token、action query、任务条件 query"
      caption="左：readout token 加在 Transformer 主干里，单向 mask 让它读取观测 token，观测 token 不读它；主干之后再对 readout 做 pooling。中：DETR 式 action query，$K$ 个 query 对应未来 $K$ 步，通过 cross-attention 读出一整段 action chunk。右：query 不再是固定参数，而由语言指令、目标图像或任务 embedding 生成，不同任务关注不同区域。"
    >
      {defs}
      {/* readout token */}
      <T x={pw / 2} y={8} w={pw} size={11.5} weight={600}>Readout token</T>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={14 + i * 26} y={110} width={20} height={20} rx={3} fill={`color-mix(in srgb, ${IN} 20%, var(--card))`} stroke={IN} />)}
      <T x={72} y={146} w={160} size={10} color={C.ink3}>观测 token</T>
      <rect x={150} y={40} width={26} height={26} rx={4} fill={`color-mix(in srgb, ${Q} 30%, var(--card))`} stroke={Q} strokeWidth={1.3} />
      <T x={163} y={30} w={80} size={10} color={Q}>readout</T>
      {[0, 2, 4].map((i) => <Arrow key={i} d={`M${24 + i * 26},107 L${158},70`} color={Q} marker={end('q')} />)}
      <T x={100} y={176} w={190} size={10} color={C.ink3}>单向：readout 读观测，</T>
      <T x={100} y={192} w={190} size={10} color={C.ink3}>观测不读 readout</T>

      {/* action query */}
      <g transform={`translate(${pw + 20},0)`}>
        <T x={pw / 2} y={8} w={pw} size={11.5} weight={600}>Action query（DETR 式）</T>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={10 + i * 24} y={40} width={20} height={20} rx={3} fill={`color-mix(in srgb, ${Q} 30%, var(--card))`} stroke={Q} />)}
        <T x={108} y={50} align="start" size={10} w={90} color={Q}>{'$K$ 个 query'}</T>
        <Box x={10} y={86} w={92} h={36} color={C.ink3} title="cross-attn" titleSize={10.5} />
        <Arrow d="M56,62 V83" color={Q} marker={end('q')} />
        <Pill x={124} y={92} w={70} h={24} color={IN} label="视觉特征" size={10} />
        <Arrow d="M121,104 H105" color={C.ink3} marker={end('g')} />
        <Arrow d="M56,125 V143" color={C.accent} marker={end('a')} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={10 + i * 24} y={146} width={20} height={20} rx={3} fill={`color-mix(in srgb, ${C.accent} 25%, var(--card))`} stroke={C.accent} />)}
        <T x={55} y={182} w={160} size={10} color={C.accent}>{'$a_{t}, \\dots, a_{t+K-1}$'}</T>
      </g>

      {/* 任务条件 query */}
      <g transform={`translate(${2 * (pw + 20)},0)`}>
        <T x={pw / 2} y={8} w={pw} size={11.5} weight={600}>任务条件 query</T>
        <Pill x={10} y={36} w={92} color={MLP} label="$e_{\text{task}}$" size={10.5} />
        <T x={56} y={74} w={160} size={9.5} color={C.ink3}>语言 / 目标图像 / 任务</T>
        <Arrow d="M105,49 H123" color={C.ink3} marker={end('g')} />
        <Box x={126} y={32} w={70} h={34} color={MLP} title="MLP" titleSize={11} />
        <Arrow d="M161,69 V95" color={Q} marker={end('q')} />
        <Pill x={70} y={98} w={128} color={Q} label="$q = \mathrm{MLP}(e_{\text{task}})$" size={10} />
        <T x={100} y={150} w={200} size={10} color={C.ink3}>不同任务，query 不同，</T>
        <T x={100} y={166} w={200} size={10} color={C.ink3}>关注的区域也不同</T>
      </g>
    </DiagramFigure>
  )
}

/** 第 3 步：怎么选 */
export function DecisionFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)' })
  const qs: [string, string, string][] = [
    ['下游要几个向量？', '一个 → 1 个 query', '一组、要降 token → $M$ 个 query'],
    ['backbone 冻结吗？', '冻结 → attentive probe（MAP 结构）', '端到端且有 CLS → 先用 CLS / GAP 当基线'],
    ['有用信息稀疏吗？', '目标小、背景大、有干扰物 → 收益明显', '信息均匀分布 → 收益有限'],
    ['不同任务关注不同内容？', '是 → 任务条件 query', '否 → 固定 query'],
    ['输入变长？', '是 → 必须传 key_padding_mask', ''],
  ]
  const rh = 46
  return (
    <DiagramFigure
      w={640}
      h={qs.length * rh}
      label="选择 attention pooling 接法的五个问题"
      caption="按顺序问五个问题。最简单的判断：先跑 mean pooling 基线；效果不好，又怀疑是因为有用信息只集中在少数 token 上，再换 attention pooling 对比。"
    >
      {defs}
      {qs.map(([q, a, b], i) => {
        const y = i * rh
        return (
          <g key={q}>
            <Box x={0} y={y} w={170} h={34} color={Q} title={`${i + 1}. ${q}`} titleSize={11} tint={14} />
            <Arrow d={`M173,${y + 17} H195`} color={C.ink3} marker={end('g')} />
            <Pill x={198} y={y + 4} w={b ? 210 : 300} color={OUT} label={a} size={10} />
            {b && <Pill x={418} y={y + 4} w={220} color={C.ink3} label={b} size={10} />}
            {i < qs.length - 1 && <Arrow d={`M85,${y + 36} V${y + rh - 3}`} color={C.ink3} marker={end('g')} />}
          </g>
        )
      })}
    </DiagramFigure>
  )
}
