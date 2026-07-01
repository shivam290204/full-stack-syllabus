import { useState } from 'react'
import { syllabusModules } from './syllabus'
import './App.css'

function App() {
  const [activeModuleId, setActiveModuleId] = useState(
    syllabusModules[0]?.id ?? 0,
  )
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>(
    {},
  )

  const activeModule =
    syllabusModules.find((module) => module.id === activeModuleId) ??
    syllabusModules[0]

  const toggleTopic = (
    moduleId: number,
    sectionIndex: number,
    topicIndex: number,
  ) => {
    const key = `${moduleId}:${sectionIndex}:${topicIndex}`

    setCompletedTopics((current) => ({
      ...current,
      [key]: !current[key],
    }))
  }

  return (
    <main className="app">
      <header className="app-header">
        <p className="app-label">Full Stack Developer Syllabus</p>
        <h1>Task Bar</h1>
        <p className="app-text">Pick a module to view its topics.</p>
      </header>

      <nav className="task-bar" aria-label="Modules">
        {syllabusModules.map((module) => {
          const isActive = module.id === activeModuleId

          return (
            <button
              key={module.id}
              type="button"
              className={`task-bar__item${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveModuleId(module.id)}
              aria-current={isActive ? 'true' : undefined}
            >
              Module {module.id}
            </button>
          )
        })}
      </nav>

      <section className="module-panel">
        <h2>
          Module {activeModule.id}: {activeModule.title}
        </h2>

        {activeModule.sections.map((section, sectionIndex) => (
          <section key={`${activeModule.id}-${sectionIndex}`} className="topic-block">
            {section.title ? <h3>{section.title}</h3> : null}
            <ul>
              {section.topics.map((topic, topicIndex) => {
                const key = `${activeModule.id}:${sectionIndex}:${topicIndex}`

                return (
                  <li key={topic}>
                    <label className="topic-item">
                      <input
                        type="checkbox"
                        checked={Boolean(completedTopics[key])}
                        onChange={() =>
                          toggleTopic(activeModule.id, sectionIndex, topicIndex)
                        }
                      />
                      <span>{topic}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </section>
    </main>
  )
}

export default App
