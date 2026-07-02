import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { designSkills, skillTabs } from '../data/skills'

export function Skills() {
  const [activeTab, setActiveTab] = useState('全部')
  const filteredSkills = useMemo(
    () => (activeTab === '全部' ? designSkills : designSkills.filter((skill) => skill.category === activeTab)),
    [activeTab],
  )

  return (
    <main className="skills-page">
      <section className="skills-hero">
        <div className="skills-breadcrumb">
          <span />
          <strong>设计 Skill</strong>
          <i>·</i>
          <em>技能</em>
        </div>
        <h1>
          {designSkills.length} 个 JDH 设计技能<span>.</span>
        </h1>
        <p>
          agent 在任务中加载的技能：风格、配色、排版、组件、生成式 UI、体验指南和数据表达。每个技能都像一份简报，
          负责把输入转成可复用的设计判断。
        </p>
      </section>

      <section className="skills-directory" aria-label="设计 Skill 目录">
        <div className="skills-tabs" role="tablist" aria-label="Skill 分类">
          {skillTabs.map((tab) => (
            <button
              aria-selected={activeTab === tab}
              className={activeTab === tab ? 'active' : undefined}
              key={tab}
              onClick={() => setActiveTab(tab)}
              role="tab"
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="skills-list">
          {filteredSkills.map((skill, index) => (
            <article className="skills-row" key={skill.id}>
              <span className="skills-index">{String(index + 1).padStart(3, '0')}</span>
              <div className={`skills-thumb ${skill.accent}`}>
                <img src="/assets/jdh-hero-visual.jpg" alt="" />
              </div>
              <div className="skills-row-content">
                <h2>{skill.title}</h2>
                <p>{skill.description}</p>
              </div>
              <div className="skills-row-meta">
                <div className="skills-chip-row">
                  <span>{skill.category}</span>
                  {skill.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a aria-label={`查看 ${skill.title}`} href="#">
                  <ArrowRight size={22} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
