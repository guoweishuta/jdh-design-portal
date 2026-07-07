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
          {designSkills.length}个 JDH 设计skill<span>.</span>
        </h1>
        <p>
          展示团队可复用的设计技能，按营销设计、用户调研、体验分析分类承载 Skill 名称、简介、标签与 JoySpace 详情。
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
            <a className="skills-row" href={`/skills/${skill.id}`} key={skill.id}>
              <span className="skills-index">{String(index + 1).padStart(3, '0')}</span>
              <div className={`skills-thumb ${skill.accent}`}>
                <img src="/assets/jdh-hero-visual.jpg" alt="" />
              </div>
              <div className="skills-row-content">
                <h2>{skill.title}</h2>
                <p>{skill.description}</p>
              </div>
              <div className="skills-row-meta">
                <span aria-label={`下载 ${skill.title}`} className="skills-download-entry">
                  下载
                </span>
                <span aria-label={`查看 ${skill.title} 详情`} className="skills-detail-entry">
                  查看详情
                  <ArrowRight size={18} strokeWidth={2.2} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
