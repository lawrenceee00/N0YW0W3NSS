import { useState, type ReactNode } from 'react';
import { Code2, Layout, Server, Database, Cpu, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { skillCategories, type SkillCategoryId } from '../data/skills';
import { SectionHeader } from '../components/SectionHeader';

const categoryIcons: Record<SkillCategoryId, ReactNode> = {
  programming: <Code2 className="h-5 w-5" />,
  frontend: <Layout className="h-5 w-5" />,
  backend: <Server className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
  hardware: <Cpu className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              kicker="Technical Skills"
              title="Languages, frameworks, and tools I work with."
              description="Organized across software engineering, database management, and embedded IoT prototyping."
            />

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === 'all'
                    ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                All
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeCategory === cat.id
                      ? 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 transition-colors duration-150 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#161619] dark:hover:border-neutral-700"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-blue-400">
                      {categoryIcons[category.id]}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {category.description}
                  </p>

                  <ul className="mt-5 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-neutral-800 dark:border-neutral-800">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                      >
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          {skill.name}
                        </span>
                        {skill.note && (
                          <span className="text-right text-xs text-neutral-500 dark:text-neutral-400">
                            {skill.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
