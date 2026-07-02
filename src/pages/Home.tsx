import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  Brain,
  Box,
  Brush,
  Grid3X3,
  Layers,
  Palette,
  SearchCheck,
  Sparkles,
  Star,
  TextCursorInput,
  Type,
} from 'lucide-react'
import { Button } from '../components/Button'
import { Tag } from '../components/Tag'
import { genUIStats } from '../data/genui'
import { guidelineHighlights, homeHero, researchHighlights, skillHighlights } from '../data/home'

const skillIcons = {
  chart: Layers,
  palette: Palette,
  text: TextCursorInput,
  bars: BarChart3,
  blocks: Blocks,
  gear: SearchCheck,
}

const guidelineIcons = {
  brain: Brain,
  type: Type,
  star: Star,
  bot: Bot,
}

const genStatIcons = {
  layers: Brush,
  palette: Palette,
  type: Type,
  box: Box,
  'bar-chart': BarChart3,
  grid: Grid3X3,
}

export function Home() {
  return (
    <>
      <section className="home-shell hero-shell">
        <div className="source-badge">参考 Open Design</div>
        <div className="hero-grid">
          <div>
            <h1>{homeHero.title}</h1>
            <p className="hero-lede">{homeHero.description}</p>
          </div>
          <div className="hero-art" aria-label="JDH Design 主视觉">
            <img src="/assets/jdh-hero-visual.jpg" alt="JDH 渐变字母、健康叶片、柔和光晕与流线组成的主视觉" />
          </div>
        </div>
      </section>

      <section className="home-shell gen-ui-block">
        <div className="source-badge">参考 UUPM</div>
        <div className="center-heading gen-ui-heading">
          <h2>
            <span>UI UX Pro Max</span>
            <strong>设计智能</strong>
          </h2>
          <p>可搜索的 UI 样式、配色方案、字体搭配、图表类型和用户体验指南数据库。借助人工智能驱动的设计建议，构建美观的界面。</p>
          <div className="actions-row gen-ui-actions">
            <Button href="/gen-ui">
              工作原理
            </Button>
            <Button href="/gen-ui#workflow" variant="secondary">
              查看演示
            </Button>
          </div>
        </div>
        <div className="stats-grid compact-stats gen-ui-stats">
          {genUIStats.map((stat) => {
            const Icon = genStatIcons[stat.icon as keyof typeof genStatIcons]
            return (
              <article className="card stat-card" key={stat.label}>
                <Icon size={26} />
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            )
          })}
        </div>
      </section>

      <section className="home-shell skill-block">
        <div className="source-badge">参考 UUPM</div>
        <div className="section-heading-row">
          <div>
            <h2>设计 Skill</h2>
            <p>常用的几个 Skill 技能，参考 UUPM 的卡片组织方式，承接团队可复用方法。</p>
          </div>
        </div>
        <div className="skill-home-grid">
          {skillHighlights.map((skill) => {
            const Icon = skillIcons[skill.icon as keyof typeof skillIcons]
            return (
              <article className="card skill-home-card" key={skill.title}>
                <span className="card-icon">
                  <Icon size={24} />
                </span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="tag-row">
                  {skill.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="home-shell guideline-system-block">
        <div className="source-badge">参考 shadcn/ui + MUI</div>
        <div className="section-heading-row">
          <div>
            <h2>设计规范</h2>
            <p>统一视觉与交互语言，提升品牌一致性与设计效率。</p>
          </div>
        </div>
        <div className="guideline-system-grid">
          {guidelineHighlights.map((item) => {
            const Icon = guidelineIcons[item.icon as keyof typeof guidelineIcons]
            return (
              <a className={`guideline-system-card ${item.tone}`} href={item.href} key={item.title}>
                <Icon size={34} strokeWidth={1.7} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.detail}</span>
                <strong>查看规范</strong>
              </a>
            )
          })}
        </div>
      </section>

      <section className="home-shell research-block">
        <div className="source-badge">参考 UUPM</div>
        <div className="section-heading-row">
          <div>
            <h2>用户洞察</h2>
            <p>基于研究与数据，理解用户需求与行为，驱动更好的产品与设计决策。</p>
          </div>
        </div>
        <div className="research-grid">
          {researchHighlights.map((item) => (
            <article className="card research-card" key={item.title}>
              <a className={`research-cover ${item.accent}`} href={item.href}>
                <img src="/assets/jdh-hero-visual.jpg" alt="" />
                <span>{item.title}</span>
                <ArrowRight size={22} />
              </a>
              <div className="research-body">
                <p>{item.subtitle}</p>
                {item.items.map((entry) => (
                  <a href={`/research/${entry.slug}`} key={entry.title}>
                    {entry.title}
                    <small>2024-05-12 · 15 页</small>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
