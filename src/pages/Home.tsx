import {
  ArrowRight,
  Bot,
  Boxes,
  Brush,
  Component,
  FileDown,
  FileStack,
  GalleryHorizontalEnd,
  GitCompareArrows,
  Image,
  MessageSquareText,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Type,
  WandSparkles,
} from 'lucide-react'
import { Button } from '../components/Button'
import { genUIIntro, genUIStats } from '../data/genui'
import { homeHero, researchHighlights } from '../data/home'
import guidelineResources from '../data/guidelineResources.json'
import { designSkills } from '../data/skills'

const guidelineIcons = {
  brain: Palette,
  type: Type,
  star: Sparkles,
  bot: Bot,
}

type GuidelineResource = {
  id: string
  category: string
  subcategory: string
  name: string
  status: string
  href: string
  sourceTitle: string
}

const guidelineHomeMeta = {
  '颜色规范': {
    tone: 'lavender',
    icon: 'brain',
    description: '色彩体系与应用规范',
    fallbackDetail: '品牌色 / 中性色 / 语义色',
  },
  'IP形象规范': {
    tone: 'pink',
    icon: 'bot',
    description: 'IP 形象与使用规范',
    fallbackDetail: '形象延展 / 场景应用',
  },
  'icon规范': {
    tone: 'warm',
    icon: 'star',
    description: '图标风格与使用规范',
    fallbackDetail: '线性 icon / 面性 icon',
  },
} as const

const guidelineCategoryGroups = (guidelineResources as GuidelineResource[]).reduce<GuidelineResource[][]>((groups, item) => {
  const existingGroup = groups.find((group) => group[0]?.category === item.category)

  if (existingGroup) {
    existingGroup.push(item)
  } else {
    groups.push([item])
  }

  return groups
}, [])

const homeGuidelines = guidelineCategoryGroups.map((group) => {
  const firstItem = group[0]
  const meta = guidelineHomeMeta[firstItem.category as keyof typeof guidelineHomeMeta] ?? guidelineHomeMeta['颜色规范']
  const subcategoryDetail = group
    .map((item) => item.subcategory)
    .filter((subcategory) => subcategory && subcategory !== '无')
    .join(' / ')

  return {
    ...meta,
    title: firstItem.category,
    detail: subcategoryDetail || meta.fallbackDetail,
    href: `/guidelines#guideline-resource-${firstItem.id}`,
  }
})

const genStatIcons = {
  components: Component,
  pages: FileStack,
  skill: WandSparkles,
  assets: Boxes,
  research: Sparkles,
  quality: ShieldCheck,
}

const skillHomeIcons = {
  fileDown: FileDown,
  brush: Brush,
  gallery: GalleryHorizontalEnd,
  image: Image,
  message: MessageSquareText,
  share: Share2,
  stethoscope: Stethoscope,
  compare: GitCompareArrows,
  smartphone: Smartphone,
}

export function Home() {
  const heroTitleLines = ['Designing', 'Future Health', 'Experiences']

  return (
    <>
      <section className="home-shell hero-shell">
        <div className="source-badge">参考 Open Design</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">{homeHero.eyebrow}</p>
            <h1 className="hero-title" aria-label={homeHero.title}>
              {heroTitleLines.map((line, index) => {
                const titleLineClass = [
                  'hero-title-line',
                  index === 1 ? 'hero-title-line-accent' : '',
                  index === 2 ? 'hero-title-line-bottom' : '',
                ]
                  .filter(Boolean)
                  .join(' ')

                return (
                  <span className={titleLineClass} key={line}>
                    {line}
                  </span>
                )
              })}
            </h1>
            <p className="hero-lede">{homeHero.description}</p>
          </div>
          <div className="hero-art" aria-label="JDH Design 主视觉">
            <img src="/assets/jdh-hero-visual.jpg" alt="JDH 渐变字母、健康叶片、柔和光晕与流线组成的主视觉" />
          </div>
        </div>
      </section>

      <section className="home-shell gen-ui-block">
        <div className="source-badge">{genUIIntro.kicker}</div>
        <div className="center-heading gen-ui-heading">
          <h2>
            <span>{genUIIntro.titlePrefix}</span>
            <strong>{genUIIntro.titleStrong}</strong>
          </h2>
          <p>{genUIIntro.description}</p>
          <div className="actions-row gen-ui-actions">
            <Button href="/gen-ui">
              进入 Gen UI
            </Button>
            <Button href="/gen-ui#workflow" variant="secondary">
              查看应用手册
            </Button>
          </div>
        </div>
        <div className="stats-grid compact-stats gen-ui-stats">
          {genUIStats.map((stat) => {
            const Icon = genStatIcons[stat.icon as keyof typeof genStatIcons]
            return (
              <article className={stat.meta ? 'card stat-card is-upcoming' : 'card stat-card'} key={stat.label}>
                <Icon size={26} />
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                {'meta' in stat && stat.meta ? <em>{stat.meta}</em> : null}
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
          {designSkills.map((skill) => {
            const Icon = skillHomeIcons[skill.icon as keyof typeof skillHomeIcons] ?? WandSparkles
            return (
              <a className={`card skill-home-card skill-home-card-${skill.accent}`} href={`/skills/${skill.id}`} key={skill.id}>
                <span className="card-icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={2.15} />
                </span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="skill-home-link" aria-label={`查看 ${skill.title}`}>
                  查看详情
                  <ArrowRight size={16} />
                </span>
              </a>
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
          {homeGuidelines.map((item) => {
            const Icon = guidelineIcons[item.icon as keyof typeof guidelineIcons]
            return (
              <a className={`guideline-system-card ${item.tone}`} href={item.href} key={item.title}>
                <span className={`guideline-icon guideline-icon-${item.icon}`} aria-hidden="true">
                  <Icon size={30} strokeWidth={2.35} />
                </span>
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
