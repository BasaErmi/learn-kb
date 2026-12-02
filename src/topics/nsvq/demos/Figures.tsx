import { Arrow, Box, C, DiagramFigure, T, useArrows } from '@/kb/components/Diagram'

const ENC = C.idm, DEC = C.fdm, CB = C.z, NZ = C.act, GR = C.accent

/** 带色边的小圆角块，里面一行字（可写公式） */
function Pill({ x, y, w, h = 26, color, label, size = 11.5, dashed }: { x: number; y: number; w: number; h?: number; color: string; label: string; size?: number; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={`color-mix(in srgb, ${color} 16%, var(--card))`} stroke={color} strokeWidth={1.3} strokeDasharray={dashed ? '4 3' : undefined} />
      <T x={x + w / 2} y={y + h / 2} w={w + 20} size={size} weight={600}>{label}</T>
    </g>
  )
}

/** 第 1 步：VQ-VAE + STE 和 NSVQ 里，谁能从重建损失拿到梯度 */
export function CompareFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)' })
  const ay = 30 // 上半部分前向这一行的中心
  return (
    <DiagramFigure
      w={620}
      h={300}
      label="VQ-VAE 加 STE 与 NSVQ 的对比：重建梯度能到达哪些组件"
      caption="上：VQ-VAE 用 argmin 选码字，量化不可导。STE 把解码器在 $c$ 处的梯度复制给 $z$；码本拿不到重建梯度，只能另加 codebook loss，编码器还要 commitment loss 和权重 $\beta$。下：NSVQ 训练时不做替换，而是给 $z$ 加一个模长 $r = \|z - c\|$、方向 $u$ 随机的扰动。$r$ 对 $z$ 和 $c$ 都可导，重建损失一条路就能同时训练编码器和码本；$u$ 只是采样值，不传梯度。"
    >
      {defs}
      <T x={0} y={4} align="start" size={12} weight={600} w={300}>VQ-VAE + STE</T>
      <Pill x={40} y={ay - 13} w={50} color={ENC} label="$z$" />
      <Arrow d={`M93,${ay} H127`} color={C.ink3} marker={end('g')} />
      <Box x={130} y={ay - 21} w={110} h={42} color={C.ink3} title="最近邻" sub="argmin，不可导" titleSize={11} subSize={9.5} />
      <Arrow d={`M243,${ay} H277`} color={C.ink3} marker={end('g')} />
      <Pill x={280} y={ay - 13} w={50} color={CB} label="$c$" />
      <Arrow d={`M333,${ay} H367`} color={C.ink3} marker={end('g')} />
      <Box x={370} y={ay - 21} w={90} h={42} color={DEC} title="解码器" titleSize={11.5} />
      <Arrow d={`M463,${ay} H497`} color={C.ink3} marker={end('g')} />
      <T x={500} y={ay} align="start" size={12} w={120}>{'$\\mathcal{L}_{\\text{rec}}$'}</T>
      <T x={65} y={ay + 30} w={200} size={10} color={GR}>重建梯度：在 c 处算，复制过来</T>
      <T x={305} y={ay + 30} w={200} size={10} color={C.ink3}>拿不到重建梯度</T>
      <Pill x={6} y={ay + 50} w={118} color={C.ink3} label="+ commitment，$\beta$" size={10.5} />
      <Pill x={246} y={ay + 50} w={118} color={C.ink3} label="+ codebook loss" size={10.5} />
      <T x={500} y={ay + 63} align="start" size={10} w={120} color={C.ink3}>共三项损失</T>

      <line x1={0} x2={620} y1={128} y2={128} stroke="var(--rule)" />
      <T x={0} y={146} align="start" size={12} weight={600} w={300}>NSVQ</T>
      <Pill x={40} y={164} w={50} color={ENC} label="$z$" />
      <Pill x={40} y={226} w={50} color={CB} label="$c$" />
      <Box x={140} y={192} w={104} h={36} color={GR} title="$r = \|z - c\|$" titleSize={11.5} tint={12} />
      <Arrow d="M93,177 H116 V205 H137" color={C.ink3} marker={end('g')} />
      <Arrow d="M93,239 H116 V216 H137" color={C.ink3} marker={end('g')} />
      <Box x={140} y={246} w={104} h={40} color={NZ} title="$u = v / \|v\|$" sub="随机方向，不传梯度" titleSize={11} subSize={9} frozen />
      <Box x={292} y={204} w={130} h={42} color={NZ} title="$\hat z = z + r \cdot u$" titleSize={12} tint={16} />
      <Arrow d="M247,210 H289" color={C.ink3} marker={end('g')} />
      <Arrow d="M247,266 H268 V238 H289" color={C.ink3} marker={end('g')} dashed />
      <Arrow d="M93,170 H357 V201" color={C.ink3} marker={end('g')} />
      <Arrow d="M425,225 H457" color={C.ink3} marker={end('g')} />
      <Box x={460} y={204} w={84} h={42} color={DEC} title="解码器" titleSize={11.5} />
      <Arrow d="M547,225 H573" color={C.ink3} marker={end('g')} />
      <T x={576} y={225} align="start" size={12} w={60}>{'$\\mathcal{L}_{\\text{rec}}$'}</T>
      <T x={430} y={270} align="start" size={10} w={190} color={GR}>{'只有重建损失；$z$、$c$ 都经 $r$ 拿到梯度'}</T>
    </DiagramFigure>
  )
}

/** 第 2 步：噪声在几何上是什么样子 */
export function GeometryFigure() {
  const zx = 190, zy = 118, R = 76
  const ca = (205 * Math.PI) / 180 // c 在圆上的角度
  const c = [zx + R * Math.cos(ca), zy - R * Math.sin(ca)]
  const samples = [20, 55, 95, 130, 160, 250, 290, 320, 345].map((d) => (d * Math.PI) / 180)
  const hl = (62 * Math.PI) / 180
  const zh = [zx + R * Math.cos(hl), zy - R * Math.sin(hl)]
  const others = [[360, 60], [330, 200], [60, 40]]
  return (
    <DiagramFigure
      w={600}
      h={236}
      schematic
      label="噪声替代的几何：以 z 为圆心、半径等于量化误差的圆上随机取一点"
      caption="$z$ 是编码器输出，$c$ 是最近的码字，$r = \|z - c\|$。训练时送进解码器的 $\hat z$ 是以 $z$ 为圆心、半径 $r$ 的圆（高维里是球面）上均匀随机的一点。码字 $c$ 本身也在这个圆上，只是其中一个特定方向；推理时就用它。"
    >
      <circle cx={zx} cy={zy} r={R} fill={`color-mix(in srgb, ${NZ} 6%, var(--card))`} stroke={NZ} strokeDasharray="5 4" />
      {samples.map((a, i) => <circle key={i} cx={zx + R * Math.cos(a)} cy={zy - R * Math.sin(a)} r={3.2} fill={NZ} opacity={0.45} />)}
      {others.map(([x, y], i) => <rect key={i} x={x - 6} y={y - 6} width={12} height={12} rx={2} fill="var(--card)" stroke={CB} strokeWidth={1.3} />)}
      <line x1={zx} y1={zy} x2={c[0]} y2={c[1]} stroke={CB} strokeWidth={1.6} />
      <T x={(zx + c[0]) / 2 + 26} y={(zy + c[1]) / 2 + 18} w={90} size={11} color={CB}>{'$r = \\|z - c\\|$'}</T>
      <line x1={zx} y1={zy} x2={zh[0]} y2={zh[1]} stroke={NZ} strokeWidth={2} />
      <circle cx={zh[0]} cy={zh[1]} r={5.5} fill={NZ} stroke="var(--card)" strokeWidth={1.4} />
      <T x={zh[0] + 8} y={zh[1] - 10} align="start" size={12} w={60} color={NZ} weight={600}>{'$\\hat z$'}</T>
      <T x={(zx + zh[0]) / 2 + 14} y={(zy + zh[1]) / 2 + 4} align="start" size={11} w={60} color={NZ}>{'$r \\cdot u$'}</T>
      <rect x={c[0] - 7} y={c[1] - 7} width={14} height={14} rx={2} fill={CB} />
      <T x={c[0] - 12} y={c[1] + 2} align="end" size={12} w={60} color={CB} weight={600}>{'$c$'}</T>
      <circle cx={zx} cy={zy} r={5.5} fill={ENC} stroke="var(--card)" strokeWidth={1.4} />
      <T x={zx + 8} y={zy + 12} align="start" size={12} w={40} color={ENC} weight={600}>{'$z$'}</T>
      <T x={300} y={zy - 52} align="start" size={10.5} w={170} color={C.ink3}>其他码字</T>
      <T x={400} y={150} align="start" size={11} w={200} color={NZ}>{'训练：$\\hat z$ 是圆上随机一点'}</T>
      <T x={400} y={172} align="start" size={11} w={200} color={CB}>{'推理：直接用 $c$'}</T>
      <T x={400} y={194} align="start" size={10.5} w={200} color={C.ink3}>两者到 z 的距离相同，方向不同</T>
    </DiagramFigure>
  )
}

/** 第 2 步：训练和推理时送进解码器的东西 */
export function TrainInferFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)' })
  const ys = [26, 104]
  return (
    <DiagramFigure
      w={620}
      h={150}
      label="训练时解码器拿到 z 加噪声，推理时拿到硬量化的码字"
      caption="训练时照常找最近的码字 $c$，但只用它算误差模长 $r$；送进解码器的是 $\hat z = z + r \cdot u$。推理时不加噪声，直接用硬量化的 $c$ 和它的编号 $k$。训练中还要周期性地把长期没被选中的码字重新初始化到常用码字附近。"
    >
      {defs}
      {['训练', '推理'].map((s, i) => <T key={s} x={0} y={ys[i]} align="start" size={12} weight={600} w={50}>{s}</T>)}
      {ys.map((y, i) => (
        <g key={i}>
          <Pill x={52} y={y - 13} w={44} color={ENC} label="$z$" />
          <Arrow d={`M99,${y} H125`} color={C.ink3} marker={end('g')} />
          <Box x={128} y={y - 20} w={96} h={40} color={C.ink3} title="最近邻" sub="找到 $c$、编号 $k$" titleSize={11} subSize={9} />
          <Arrow d={`M227,${y} H253`} color={C.ink3} marker={end('g')} />
        </g>
      ))}
      <Box x={256} y={ys[0] - 20} w={110} h={40} color={GR} title="$r = \|z - c\|$" titleSize={11.5} tint={12} />
      <Arrow d={`M369,${ys[0]} H395`} color={C.ink3} marker={end('g')} />
      <Box x={398} y={ys[0] - 20} w={118} h={40} color={NZ} title="$\hat z = z + r \cdot u$" titleSize={11.5} tint={16} />
      <Arrow d={`M519,${ys[0]} H535`} color={C.ink3} marker={end('g')} />
      <Box x={538} y={ys[0] - 20} w={78} h={40} color={DEC} title="解码器" titleSize={11.5} />
      <Pill x={256} y={ys[1] - 13} w={110} color={CB} label="$c$（硬量化）" size={11} />
      <Arrow d={`M369,${ys[1]} H535`} color={C.ink3} marker={end('g')} />
      <T x={452} y={ys[1] - 11} w={160} size={10} color={C.ink3}>不加噪声</T>
      <Box x={538} y={ys[1] - 20} w={78} h={40} color={DEC} title="解码器" titleSize={11.5} />
    </DiagramFigure>
  )
}

/** 第 3 步：计算图与反向梯度 */
export function GradGraphFigure() {
  const { defs, end } = useArrows({ g: 'var(--ink-3)', a: 'var(--accent)' })
  return (
    <DiagramFigure
      w={620}
      h={232}
      label="NSVQ 的计算图：模长 r 同时依赖 z 和 c，方向 u 不携带梯度"
      caption="灰色是前向，橙色是每个节点收到的梯度，$g = \partial\mathcal{L}/\partial\hat z$ 是解码器回传的梯度。$z$ 有两条路：直接进入 $\hat z$，以及经过 $r$。$c$ 只经过 $r$。$u$ 是采样出来的值，前向参与计算，但不往回传梯度。"
    >
      {defs}
      <Pill x={0} y={20} w={46} color={ENC} label="$z$" />
      <Pill x={0} y={132} w={46} color={CB} label="$c$" />
      <Box x={96} y={74} w={92} h={36} color={C.ink3} title="$e = z - c$" titleSize={11.5} />
      <Arrow d="M49,40 H70 V84 H93" color={C.ink3} marker={end('g')} />
      <Arrow d="M49,145 H70 V100 H93" color={C.ink3} marker={end('g')} />
      <Box x={230} y={74} w={92} h={36} color={GR} title="$r = \|e\|$" titleSize={11.5} tint={12} />
      <Arrow d="M191,92 H227" color={C.ink3} marker={end('g')} />
      <Box x={230} y={140} w={92} h={40} color={NZ} title="$u$" sub="采样值，无梯度" titleSize={11.5} subSize={9} frozen />
      <Box x={372} y={64} w={118} h={44} color={NZ} title="$\hat z = z + r u$" titleSize={11.5} tint={16} />
      <Arrow d="M325,92 H369" color={C.ink3} marker={end('g')} />
      <Arrow d="M325,160 H346 V100 H369" color={C.ink3} marker={end('g')} dashed />
      <Arrow d="M49,28 H431 V61" color={C.ink3} marker={end('g')} />
      <Arrow d="M493,86 H527" color={C.ink3} marker={end('g')} />
      <T x={532} y={86} align="start" size={12} w={90}>{'$\\mathcal{L}(\\hat z)$'}</T>
      {/* 各节点收到的梯度 */}
      <T x={431} y={124} w={150} size={10.5} color={GR}>{'$g = \\partial\\mathcal{L}/\\partial\\hat z$'}</T>
      <T x={276} y={124} w={160} size={10.5} color={GR}>{'$\\partial\\mathcal{L}/\\partial r = u^\\top g$'}</T>
      <T x={0} y={180} align="start" size={10.5} w={220} color={GR}>{'$\\partial\\mathcal{L}/\\partial c = -\\dfrac{e}{r}\\,(u^\\top g)$'}</T>
      <T x={60} y={8} align="start" size={10.5} w={260} color={GR}>{'$\\partial\\mathcal{L}/\\partial z = g + \\dfrac{e}{r}\\,(u^\\top g)$'}</T>
      <T x={0} y={214} align="start" size={10} w={600} color={C.ink3}>{'$z$ 的第一项来自直接那条路，第二项来自经过 $r$ 的那条路'}</T>
    </DiagramFigure>
  )
}

/** 第 3 步：∂L/∂r > 0 时，梯度下降让 c 和 z 各往哪动（示意） */
export function PullFigure() {
  const { defs, end } = useArrows({ c: 'var(--c-latent)', z: 'var(--c-idm)', g: 'var(--c-fdm)' })
  const zx = 200, zy = 122, R = 86
  const ca = (200 * Math.PI) / 180, ha = (70 * Math.PI) / 180
  const c = [zx + R * Math.cos(ca), zy - R * Math.sin(ca)]
  const zh = [zx + R * Math.cos(ha), zy - R * Math.sin(ha)]
  const ux = (zx - c[0]) / R, uy = (zy - c[1]) / R // 从 c 指向 z 的单位向量
  return (
    <DiagramFigure
      w={620}
      h={244}
      schematic
      label="量化误差拖累重建时，码字沿连线被拉向 z，z 也被拉向码字，同时还收到普通的重建梯度"
      caption="假设这一次 $\partial\mathcal{L}/\partial r > 0$，即半径变大会让重建变差。梯度下降要缩小半径 $r = \|z - c\|$，办法只有让 $c$ 和 $z$ 互相靠近：$c$ 沿连线移向 $z$（码本更新），$z$ 也沿连线移向 $c$（相当于 commitment）。此外 $z$ 还收到普通的重建梯度 $g$，把它往解码器希望的方向推。两条“互相靠近”的箭头力度都等于 $\partial\mathcal{L}/\partial r$，由重建损失决定。"
    >
      {defs}
      <circle cx={zx} cy={zy} r={R} fill={`color-mix(in srgb, ${NZ} 6%, var(--card))`} stroke={NZ} strokeDasharray="5 4" />
      <line x1={zx} y1={zy} x2={c[0]} y2={c[1]} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={zx} y1={zy} x2={zh[0]} y2={zh[1]} stroke={NZ} strokeWidth={1.6} />
      <circle cx={zh[0]} cy={zh[1]} r={5} fill={NZ} stroke="var(--card)" strokeWidth={1.4} />
      <T x={zh[0] + 8} y={zh[1] - 8} align="start" size={12} w={40} color={NZ} weight={600}>{'$\\hat z$'}</T>
      {/* c 沿连线移向 z */}
      <Arrow d={`M${c[0] + ux * 10},${c[1] + uy * 10} L${c[0] + ux * 46},${c[1] + uy * 46}`} color={CB} marker={end('c')} width={2.4} />
      {/* z 沿连线移向 c（第二项） */}
      <Arrow d={`M${zx - ux * 8},${zy - uy * 8} L${zx - ux * 34},${zy - uy * 34}`} color={ENC} marker={end('z')} width={2.4} />
      {/* z 的第一项：普通重建梯度 */}
      <Arrow d={`M${zx + 6},${zy - 4} L${zx + 58},${zy - 40}`} color={DEC} marker={end('g')} width={2.4} dashed />
      <rect x={c[0] - 7} y={c[1] - 7} width={14} height={14} rx={2} fill={CB} />
      <T x={c[0] - 12} y={c[1] + 2} align="end" size={12} w={40} color={CB} weight={600}>{'$c$'}</T>
      <circle cx={zx} cy={zy} r={5.5} fill={ENC} stroke="var(--card)" strokeWidth={1.4} />
      <T x={zx + 4} y={zy + 16} align="start" size={12} w={40} color={ENC} weight={600}>{'$z$'}</T>
      <T x={350} y={70} align="start" size={11} w={270} color={CB}>{'码本：$c$ 沿连线移向 $z$'}</T>
      <T x={350} y={92} align="start" size={10} w={270} color={C.ink3}>{'力度 $= \\partial\\mathcal{L}/\\partial r$，取代 codebook loss'}</T>
      <T x={350} y={126} align="start" size={11} w={270} color={ENC}>{'编码器：$z$ 沿连线移向 $c$'}</T>
      <T x={350} y={148} align="start" size={10} w={270} color={C.ink3}>{'力度同样 $= \\partial\\mathcal{L}/\\partial r$，取代 commitment'}</T>
      <T x={350} y={182} align="start" size={11} w={270} color={DEC}>{'编码器：再沿 $-g$ 往重建更好的方向挪'}</T>
      <T x={350} y={204} align="start" size={10} w={270} color={C.ink3}>{'在 $\\hat z$ 处算，虚线箭头'}</T>
    </DiagramFigure>
  )
}

/** 第 4 步：噪声随训练自动变小（示意） */
export function ShrinkFigure() {
  const stages = [{ r: 62, t: '训练早期' }, { r: 36, t: '训练中期' }, { r: 14, t: '训练后期' }]
  return (
    <DiagramFigure
      w={600}
      h={178}
      schematic
      label="随着码本和编码器贴合，量化误差变小，噪声圆收缩"
      caption="码本和编码器越来越贴合，量化误差 $r$ 下降，噪声圆随之收缩；到后期 $\hat z$ 已经很接近 $c$，推理时直接换成 $c$ 才不出问题。但圆上随机的方向和 $c$ 的那个特定方向始终不同，是“覆盖”而不是“对齐”，$r$ 较大时会有损失。"
    >
      {stages.map((s, i) => {
        const cx = 100 + i * 200, cy = 86
        const a = (210 * Math.PI) / 180
        return (
          <g key={s.t}>
            <T x={cx} y={8} w={160} size={11.5} weight={600}>{s.t}</T>
            <circle cx={cx} cy={cy} r={s.r} fill={`color-mix(in srgb, ${NZ} 7%, var(--card))`} stroke={NZ} strokeDasharray="4 3" />
            {[30, 100, 150, 280, 330].map((d, j) => <circle key={j} cx={cx + s.r * Math.cos((d * Math.PI) / 180)} cy={cy - s.r * Math.sin((d * Math.PI) / 180)} r={2.6} fill={NZ} opacity={0.5} />)}
            <rect x={cx + s.r * Math.cos(a) - 6} y={cy - s.r * Math.sin(a) - 6} width={12} height={12} rx={2} fill={CB} />
            <circle cx={cx} cy={cy} r={4.5} fill={ENC} />
            <T x={cx} y={162} w={160} size={10.5} color={C.ink3}>{`$r$ ${['大', '变小', '很小'][i]}`}</T>
          </g>
        )
      })}
    </DiagramFigure>
  )
}
