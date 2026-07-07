import { ArrowUpRight, Layers3 } from 'lucide-react'
import { DocShell, type DocNavGroup, type DocScope } from '../components/DocShell'
import { designSkills } from '../data/skills'

type DesignSkill = (typeof designSkills)[number] & {
  docHref?: string
  sourceTitle?: string
}

const skills = designSkills as DesignSkill[]

const skillScopes: DocScope[] = [
  { label: 'JDH | Skill', description: '设计技能文档与原始资料' },
  { label: 'AI | 生成能力', description: '生成式 UI 与智能协作 Skill' },
  { label: 'Design | 方法库', description: '体验、视觉与数据表达方法' },
]

function makeSkillNavGroups(activeId: string): DocNavGroup[] {
  const categoryMap = new Map<string, DesignSkill[]>()

  skills.forEach((skill) => {
    const list = categoryMap.get(skill.category) ?? []
    list.push(skill)
    categoryMap.set(skill.category, list)
  })

  return Array.from(categoryMap, ([title, items]) => ({
    title,
    items: items.map((skill) => ({
      label: skill.title,
      href: `/skills/${skill.id}`,
      active: skill.id === activeId,
    })),
  }))
}

function SkillPreview({ skill }: { skill: DesignSkill }) {
  const title = skill.sourceTitle || skill.title

  if (skill.docHref) {
    return (
      <aside className="guideline-resource-preview is-guideline-document-preview skill-document-preview" aria-label="Skill 原文档预览">
        <div className="guideline-document-panel">
          <div className="guideline-document-toolbar">
            <span>{title}</span>
            <a href={skill.docHref} rel="noreferrer" target="_blank">
              查看原链接 <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="guideline-iframe-shell" data-document-title={title}>
            <iframe
              title={title}
              src={skill.docHref}
              referrerPolicy="no-referrer-when-downgrade"
              allow="storage-access; clipboard-read; clipboard-write; fullscreen"
            />
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside className="guideline-resource-preview skill-document-preview" aria-label="Skill 文档占位">
      <div className="guideline-preview-head">
        <div>
          <p>{skill.category} / Skill 文档</p>
          <h1>{skill.title}</h1>
          <span>{skill.description}</span>
        </div>
        <span className="resource-status is-building">建设中</span>
      </div>

      <div className="guideline-empty-preview">
        <Layers3 size={30} />
        <h2>{skill.title}文档待配置</h2>
        <p>当前 Skill 已有三级页面入口；后续在数据里补充 JoySpace 原文档链接后，右侧会直接透传显示。</p>
      </div>
    </aside>
  )
}

export function SkillDetail({ slug }: { slug: string }) {
  const activeSkill = skills.find((skill) => skill.id === slug) ?? skills[0]
  const navGroups = makeSkillNavGroups(activeSkill.id)

  return (
    <DocShell activeScope="JDH | Skill" navGroups={navGroups} scopes={skillScopes}>
      <div className="guidelines-doc-canvas doc-canvas-wide guideline-resource-canvas skill-resource-canvas" id="doc-body">
        <article className="guidelines-doc-article doc-article-wide guideline-resource-article skill-resource-article">
          <section className="guideline-resource-board skill-resource-board">
            <SkillPreview skill={activeSkill} key={activeSkill.id} />
          </section>
        </article>
      </div>
    </DocShell>
  )
}
